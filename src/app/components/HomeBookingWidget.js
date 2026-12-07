"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import AddressInput from "./AddressInput";

const BookingModal = dynamic(() => import("./BookingModal"), { ssr: false });

export default function HomeBookingWidget() {
  const [trip, setTrip] = useState({
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
  });
  const [bookingOpen, setBookingOpen] = useState(false);
  const [formError, setFormError] = useState("");

  function updateTrip(field, value) {
    setTrip((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(`${trip.date}T00:00:00`) < today) {
      setFormError("Choose today or a future pickup date.");
      return;
    }
    setFormError("");
    setBookingOpen(true);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="luxury-form w-full border rounded-2xl p-5 md:p-8 text-left shadow-2xl">
        <p className="text-gold uppercase tracking-[0.2em] text-xs mb-2">
          Niagara Falls Limousine Service
        </p>
        <h1 className="text-3xl md:text-4xl mb-2">Book your ride</h1>
        <p className="text-gray-300 text-sm mb-6">
          Enter your route and pickup time to choose a vehicle.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-sm text-gray-300">
            Pickup location
            <AddressInput
              id="home-pickup"
              placeholder="Pickup location"
              value={trip.pickup}
              onChange={(value) => updateTrip("pickup", value)}
              required
            />
          </label>
          <label className="block text-sm text-gray-300">
            Destination
            <AddressInput
              id="home-dropoff"
              placeholder="Destination"
              value={trip.dropoff}
              onChange={(value) => updateTrip("dropoff", value)}
              required
            />
          </label>
          <label className="block text-sm text-gray-300">
            Pickup date
            <input
              type="date"
              value={trip.date}
              onChange={(event) => {
                setFormError("");
                updateTrip("date", event.target.value);
              }}
              required
              className="mt-1 w-full bg-card border border-border rounded-md px-4 py-3 focus:border-gold outline-none"
            />
          </label>
          <label className="block text-sm text-gray-300">
            Pickup time
            <input
              type="time"
              value={trip.time}
              onChange={(event) => updateTrip("time", event.target.value)}
              required
              className="mt-1 w-full bg-card border border-border rounded-md px-4 py-3 focus:border-gold outline-none"
            />
          </label>
        </div>

        {formError && (
          <p className="mt-4 text-gray-300 text-sm" role="alert">
            {formError}
          </p>
        )}
        <button
          type="submit"
          className="mt-6 w-full border border-gold bg-gold text-black px-6 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-gold-light transition-colors"
        >
          Continue to vehicle selection
        </button>
      </form>

      {bookingOpen && (
        <BookingModal
          initialDetails={trip}
          onClose={() => setBookingOpen(false)}
        />
      )}
    </>
  );
}
