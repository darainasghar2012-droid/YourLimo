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
      <form onSubmit={handleSubmit} className="home-booking-form luxury-form w-full border rounded-2xl p-4 sm:p-5 md:p-8 text-left shadow-2xl">
        <p className="text-gold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-1">
          Niagara Falls Limousine Service
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl mb-1">Book your ride</h1>
        <p className="text-gray-300 text-xs sm:text-sm mb-4">
          Enter your route and pickup time to choose a vehicle.
        </p>

        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-3 sm:gap-4">
          <label className="col-span-2 sm:col-span-1 block min-w-0 text-xs sm:text-sm text-gray-300">
            Pickup location
            <AddressInput
              id="home-pickup"
              placeholder="Pickup location"
              value={trip.pickup}
              onChange={(value) => updateTrip("pickup", value)}
              required
            />
          </label>
          <label className="col-span-2 sm:col-span-1 block min-w-0 text-xs sm:text-sm text-gray-300">
            Destination
            <AddressInput
              id="home-dropoff"
              placeholder="Destination"
              value={trip.dropoff}
              onChange={(value) => updateTrip("dropoff", value)}
              required
            />
          </label>
          <label className="col-span-2 sm:col-span-1 block min-w-0 text-sm text-gray-300">
            Pickup date
            <input
              type="date"
              value={trip.date}
              onChange={(event) => {
                setFormError("");
                updateTrip("date", event.target.value);
              }}
              required
              className="mt-1 box-border block w-full min-w-0 max-w-full bg-card border border-border rounded-md px-2.5 sm:px-4 py-2.5 focus:border-gold outline-none"
            />
          </label>
          <label className="col-span-2 sm:col-span-1 block min-w-0 text-sm text-gray-300">
            Pickup time
            <input
              type="time"
              value={trip.time}
              onChange={(event) => updateTrip("time", event.target.value)}
              required
              className="mt-1 box-border block w-full min-w-0 max-w-full bg-card border border-border rounded-md px-2.5 sm:px-4 py-2.5 focus:border-gold outline-none"
            />
          </label>
        </div>

        {formError && (
          <p className="col-span-2 mt-1 text-gray-300 text-xs sm:text-sm" role="alert">
            {formError}
          </p>
        )}
        <button
          type="submit"
          className="col-span-2 mt-1 w-full border border-gold bg-gold text-black px-4 py-2.5 rounded-full uppercase tracking-widest text-xs sm:text-sm hover:bg-gold-light transition-colors"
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
