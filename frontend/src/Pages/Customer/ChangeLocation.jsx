import React, { useState, useRef, useEffect } from "react";
import DressNavBar from "./DressNavBar";
import NavbarCustomer from "./customerNavBar";
import { APIProvider, Map, AdvancedMarker, useMapsLibrary } from "@vis.gl/react-google-maps";

const defaultCenter = { lat: 28.6139, lng: 77.2090 };

const PlaceAutocomplete = ({ onPlaceSelect }) => {
  const containerRef = useRef(null);
  const placesLib = useMapsLibrary("places");

  useEffect(() => {
    if (!placesLib || !containerRef.current) return;

    const placeAutocomplete = new placesLib.PlaceAutocompleteElement({
      requestedLanguage: "en",
      requestedRegion: "in",
    });

    placeAutocomplete.style.width = "100%";
    containerRef.current.appendChild(placeAutocomplete);

    //  Updated to the correct beta event name "gmp-select"
    placeAutocomplete.addEventListener("gmp-select", async (event) => {
      const place = event.placePrediction.toPlace();

      await place.fetchFields({ fields: ["displayName", "formattedAddress", "location"] });

      console.log("📍 Location Detail:", place);

      //  Execute .lat() and .lng() to extract the raw numbers immediately
      if (place.location) {
        onPlaceSelect({
          lat: place.location.lat(),
          lng: place.location.lng(),
        });
      }
    });

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [placesLib, onPlaceSelect]);

  return (
    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10 w-11/12 max-w-lg">
      <div
        ref={containerRef}
        className="w-full bg-white/95 backdrop-blur-md border border-gray-200 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] overflow-hidden px-4 py-1"
        style={{
          "--gmp-mat-color-primary": "#3b82f6",
          borderRadius: "9999px",
        }}
      />
    </div>
  );
};

export default function ChangeLocation() {
  const [currentLocation, setCurrentLocation] = useState(defaultCenter);

  //  Simplified the handler to just accept the flat { lat, lng } object
  const handlePlaceSelect = (locationCoordinates) => {
    if (locationCoordinates) {
      setCurrentLocation(locationCoordinates);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900 font-sans">
      <NavbarCustomer />
      <DressNavBar />

      <div className="px-6 py-4 bg-white shadow-sm z-10 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Change Location</h1>
      </div>

      <APIProvider
        apiKey="AIzaSyBLlx4XCpiYW8hiVUGG1XZ-KppELR7cEss"
        version="beta" 
      >
        <div className="relative flex-grow w-full">
          <PlaceAutocomplete onPlaceSelect={handlePlaceSelect} />

          <Map
            defaultCenter={defaultCenter}
            center={currentLocation}
            zoom={15}
            disableDefaultUI={true}
            zoomControl={true}
            mapId="DEMO_MAP_ID"
            style={{ width: "100%", height: "100%" }}
          >
            <AdvancedMarker position={currentLocation} />
          </Map>
        </div>
      </APIProvider>
    </div>
  );
}