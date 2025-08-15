import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, TextInput, PermissionsAndroid, Platform, NativeEventEmitter, NativeModules } from "react-native";
import BleManager from "react-native-ble-manager";
import { Buffer } from "buffer";

const BleManagerModule = NativeModules.BleManager;
const bleEmitter = new NativeEventEmitter(BleManagerModule);

const SERVICE_UUID = "12345678-1234-5678-1234-56789abcdef0";
const CHARACTERISTIC_UUID = "87654321-4321-6789-4321-0fedcba98765";

export default function ConnectionScreen() {
  const [devices, setDevices] = useState([]);
  const [connectedDevice, setConnectedDevice] = useState(null);
  const [message, setMessage] = useState("");
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    BleManager.start({ showAlert: false });
    requestPermissions();

    const discoverSub = bleEmitter.addListener("BleManagerDiscoverPeripheral", handleDiscover);
    const disconnectSub = bleEmitter.addListener("BleManagerDisconnectPeripheral", handleDisconnect);

    return () => {
      discoverSub.remove();
      disconnectSub.remove();
    };
  }, []);

  const log = (msg) => setLogs((prev) => [...prev, msg]);

  async function requestPermissions() {
    if (Platform.OS === "android") {
      await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE
      ]);
    }
  }

  function handleDiscover(device) {
    if (device.name && !devices.find((d) => d.id === device.id)) {
      setDevices((prev) => [...prev, device]);
      log(`Found: ${device.name} (${device.id})`);
    }
  }

  function handleDisconnect(data) {
    log(`Disconnected from ${data.peripheral}`);
    setConnectedDevice(null);
  }

  async function startAdvertising() {
    try {
      await BleManager.createPeripheral();
      await BleManager.startAdvertising({
        serviceUUIDs: [SERVICE_UUID],
        localName: "TalkTrave-User1"
      });
      log("Started advertising");
    } catch (err) {
      log(`Advertising error: ${err}`);
    }
  }

  function startScan() {
    setDevices([]);
    BleManager.scan([], 5, true);
    log("Scanning started");
  }

  async function connect(deviceId) {
    try {
      await BleManager.connect(deviceId);
      await BleManager.retrieveServices(deviceId);
      setConnectedDevice(deviceId);
      log(`Connected to ${deviceId}`);
    } catch (err) {
      log(`Connection error: ${err}`);
    }
  }

  async function sendMessage() {
    if (!connectedDevice || !message) return;
    try {
      const data = Buffer.from(message).toString("base64");
      await BleManager.write(
        connectedDevice,
        SERVICE_UUID,
        CHARACTERISTIC_UUID,
        data
      );
      log(`Sent: ${message}`);
      setMessage("");
    } catch (err) {
      log(`Send error: ${err}`);
    }
  }

  return (
    <View className="flex-1 bg-white p-5">
      <Text className="text-xl font-bold mb-5">Offline BLE Connection</Text>

      {!connectedDevice ? (
        <>
          <TouchableOpacity className="bg-blue-500 p-3 rounded-xl mb-3" onPress={startAdvertising}>
            <Text className="text-white font-semibold text-center">Start Advertising (Person 1)</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-green-500 p-3 rounded-xl mb-3" onPress={startScan}>
            <Text className="text-white font-semibold text-center">Scan Devices (Person 2)</Text>
          </TouchableOpacity>

          <FlatList
            data={devices}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="border border-gray-300 rounded-lg p-3 mb-2"
                onPress={() => connect(item.id)}
              >
                <Text className="font-medium">{item.name}</Text>
                <Text className="text-xs text-gray-500">{item.id}</Text>
              </TouchableOpacity>
            )}
          />
        </>
      ) : (
        <>
          <Text className="mb-3">Connected to {connectedDevice}</Text>
          <TextInput
            className="border border-gray-300 rounded-lg p-3 mb-3"
            value={message}
            onChangeText={setMessage}
            placeholder="Type message"
          />
          <TouchableOpacity className="bg-purple-500 p-3 rounded-xl" onPress={sendMessage}>
            <Text className="text-white font-semibold text-center">Send Message</Text>
          </TouchableOpacity>
        </>
      )}

      <View className="mt-5 flex-1">
        <Text className="font-bold mb-2">Logs:</Text>
        <FlatList
          data={logs}
          renderItem={({ item }) => <Text className="text-xs text-gray-500">{item}</Text>}
        />
      </View>
    </View>
  );
}
