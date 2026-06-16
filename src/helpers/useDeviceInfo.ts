import { useEffect, useState } from "react";
import { UAParser } from "ua-parser-js";

const parser = new UAParser();

export interface ApplicationDevice {
  deviceName: string;
  deviceOS: string;
  deviceOSVersion: string;
  deviceType: string;
}

export async function getDeviceInfo(): Promise<ApplicationDevice> {
  const nav = navigator as any;
  const os = parser.getOS();
  const uaDevice = parser.getDevice();

  const isMobile: boolean = nav.userAgentData
    ? nav.userAgentData.mobile
    : uaDevice.type === "mobile";

  const deviceOS = os.name ?? "Unknown";
  let deviceOSVersion = os.version ?? "Unknown";
  let deviceType = "PC";
  let deviceName = "Unknown";

  if (isMobile) {
    deviceType = uaDevice.type === "tablet" ? "Tablet" : "Mobile";

    if (deviceOS === "iOS") {
      deviceName = uaDevice.model ?? "Unknown";
    } else if (deviceOS === "Android") {
      if (nav.userAgentData?.getHighEntropyValues) {
        // Android locks the UA string in v10 — High Entropy API returns the actual version
        const values = await nav.userAgentData.getHighEntropyValues([
          "model",
          "platformVersion",
        ]);
        deviceName = values.model ?? "Unknown";
        deviceOSVersion = values.platformVersion ?? deviceOSVersion;
      } else {
        deviceName = uaDevice.model ?? "Unknown";
      }
    }
  } else {
    deviceName = uaDevice.model ?? "PC";
  }

  return { deviceName, deviceOS, deviceOSVersion, deviceType };
}

export function useDeviceInfo() {
  const [device, setDevice] = useState<ApplicationDevice | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | undefined>(undefined);

  useEffect(() => {
    getDeviceInfo()
      .then(setDevice)
      .catch((err) => setError(err instanceof Error ? err : new Error(String(err))))
      .finally(() => setLoading(false));
  }, []);

  return { device, loading, error };
}
