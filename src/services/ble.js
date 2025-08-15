import { BleManager } from 'react-native-ble-plx';
import { Buffer } from 'buffer';

const bleManager = new BleManager();

// UUIDs for service/characteristics (replace with your real ones from BLE device)
const SERVICE_UUID = '0000abcd-0000-1000-8000-00805f9b34fb';
const CHARACTERISTIC_UUID = '0000dcba-0000-1000-8000-00805f9b34fb';

let connectedDevice = null;
let onMessageCallback = null;

export const initBLE = () => {
  return bleManager;
};

export const setOnMessageReceived = (callback) => {
  onMessageCallback = callback;
};

// Scan for devices
export const scanForDevices = (onDeviceFound) => {
  bleManager.startDeviceScan(null, null, (error, device) => {
    if (error) {
      console.error('Scan error:', error);
      return;
    }
    if (device && device.name) {
      onDeviceFound(device);
    }
  });
};

// Stop scanning
export const stopScan = () => {
  bleManager.stopDeviceScan();
};

// Connect to device
export const connectToDevice = async (deviceId) => {
  try {
    const device = await bleManager.connectToDevice(deviceId);
    connectedDevice = device;
    await device.discoverAllServicesAndCharacteristics();

    // Listen for messages
    device.monitorCharacteristicForService(
      SERVICE_UUID,
      CHARACTERISTIC_UUID,
      (error, characteristic) => {
        if (error) {
          console.error('Monitor error:', error);
          return;
        }
        if (characteristic?.value) {
          const decoded = Buffer.from(characteristic.value, 'base64').toString('utf8');
          if (onMessageCallback) {
            onMessageCallback(decoded);
          }
        }
      }
    );

    return device;
  } catch (error) {
    console.error('Connection error:', error);
    throw error;
  }
};

// Send a message (splits into 20-byte chunks for BLE)
export const sendMessage = async (text) => {
  if (!connectedDevice) {
    console.warn('No device connected');
    return;
  }

  // Split into 20-byte chunks
  const bytes = Buffer.from(text, 'utf8');
  const chunkSize = 20;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.slice(i, i + chunkSize);
    await connectedDevice.writeCharacteristicWithoutResponseForService(
      SERVICE_UUID,
      CHARACTERISTIC_UUID,
      Buffer.from(chunk).toString('base64')
    );
  }
};

// Disconnect
export const disconnectDevice = async () => {
  if (connectedDevice) {
    await bleManager.cancelDeviceConnection(connectedDevice.id);
    connectedDevice = null;
  }
};
