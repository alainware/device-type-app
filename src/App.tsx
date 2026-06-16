import { useDeviceInfo } from "./helpers/useDeviceInfo";

function App() {
  
  const {device} = useDeviceInfo();


  return (
    <>
      {device ? (
        <ul>
          <li>Name: {device.deviceName}</li>
          <li>OS: {device.deviceOS}</li>
          <li>OS Version: {device.deviceOSVersion}</li>
          <li>Type: {device.deviceType}</li>
        </ul>
      ) : (
        <p>Detecting device...</p>
      )}
    </>
  );
}

export default App;