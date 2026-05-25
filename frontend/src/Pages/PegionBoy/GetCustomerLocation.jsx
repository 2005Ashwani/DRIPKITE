import { useState } from "react";

export default function GetCustomerLocation() {
  const [location, setLocation] = useState(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLocation({ lat, lng });

        console.log("Latitude:", lat);
        console.log("Longitude:", lng);
      },
      (error) => {
        console.error(error.message);
      }
    );
  };

  return (
    <div>
      <button onClick={getLocation}>Get My Location</button>

      {location && (
        <div>
          <p>Latitude: {location.lat}</p>
          <p>Longitude: {location.lng}</p>
        </div>
      )}
    </div>
  );
}