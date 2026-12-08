"use client";

import { useEffect, useRef, useState } from "react";

export let scriptLoadingPromise = null;

export function loadGoogleMapsScript() {
  if (window.google?.maps?.places) return Promise.resolve();
  if (scriptLoadingPromise) return scriptLoadingPromise;

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  if (!apiKey) {
    return Promise.reject(new Error("Google Maps API key is not configured."));
  }

  scriptLoadingPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.onload = () => {
      if (window.google?.maps?.places) {
        resolve();
      } else {
        scriptLoadingPromise = null;
        reject(new Error("Google Maps Places could not be loaded."));
      }
    };
    script.onerror = () => {
      scriptLoadingPromise = null;
      reject(new Error("Google Maps failed to load."));
    };
    document.head.appendChild(script);
  });

  return scriptLoadingPromise;
}

export default function AddressInput({ id, placeholder, value, onChange, required }) {
  const inputRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [suggestionError, setSuggestionError] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!scriptLoaded || !inputRef.current) return;

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      componentRestrictions: { country: ["ca", "us"] },
      fields: ["formatted_address"],
    });

    const listener = autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (place.formatted_address) {
        onChangeRef.current(place.formatted_address);
      }
    });

    return () => listener.remove();
  }, [scriptLoaded]);

  function loadSuggestions() {
    if (scriptLoaded) return;
    loadGoogleMapsScript()
      .then(() => setScriptLoaded(true))
      .catch((error) => {
        console.error("Address suggestions could not be loaded:", error);
        setSuggestionError(true);
      });
  }

  function handleChange(event) {
    onChangeRef.current(event.currentTarget.value);
  }

  return (
    <span className="block">
      <input
        ref={inputRef}
        id={id}
        type="text"
        autoComplete="street-address"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onFocus={loadSuggestions}
        required={required}
        className="mt-1 box-border block w-full min-w-0 max-w-full bg-card border border-border rounded-md px-4 py-3 focus:border-gold outline-none"
      />
      {suggestionError && (
        <span className="block mt-1 text-xs text-gray-300" role="status">
          Address suggestions are unavailable. You can still type the address.
        </span>
      )}
    </span>
  );
}