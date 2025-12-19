import { useState } from 'react';
import MapView from '../components/MapView';
import hero from '../assets/truckimg.png';
import { useAppContext } from '../context/ContextApi';

export default function CustomerBooking() {
  const [truck, setTruck] = useState("Mini Truck");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  return (
    <div className="h-screen flex">
      <div className="bg-primary p-4 flex items-center justify-end pb-50 pl-30 flex-col space-y-4">
        <h2 className="text-xl text-white font-medium mb-4">Book a Truck</h2>
        

        <input
          type="text"
          placeholder="Pickup Location"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          className="border border-gray-600 w-80 h-10 focus:border-secondary  focus:outline-0  rounded-full text-gray-500 px-4 py-2"
        />
        <input
          type="text"
          placeholder="Drop-off Location"
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
          className="border border-gray-600 w-80 h-10  focus:border-secondary  focus:outline-0  rounded-full text-gray-500 px-4 py-2"
        />

        <select
          className="border bg-primary border-gray-600 w-80 h-10  focus:border-secondary  focus:outline-0  rounded-full text-gray-500 px-4 py-2"
          value={truck}
          onChange={(e) => setTruck(e.target.value)}
        >
          <option value="Mini-Truck">Mini Truck</option>
          <option value="Medium-Truck">Medium Truck</option>
          <option value="Heavy-Truck">Heavy Truck</option>
        </select>

        <button
          disabled={!pickup || !drop}
          className="bg-green-600 disabled:bg-gray-400 text-white w-80 py-2 rounded-full"
        >
          Confirm Booking
        </button>
      </div>

      <div className="w-full h-full bg-primary">
        <img src={hero} className="w-200 popup mt-20" alt="Truck Hero" />
      </div>
    </div>
  );
}
