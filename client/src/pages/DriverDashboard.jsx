import DriverAcceptCard from "../components/DriverAcceptCard";

export default function DriverDashboard() {
  return (
    <div className="bg-primary px-10 h-screen">
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold text-white mb-4">
          Driver Dashboard
        </h2>
        <button className="bg-red-900 text-white px-4 py-2 rounded mb-3">
          Go Online
        </button>
      </div>

      <div className="py-4 w-full space-y-4 px-50">
        <DriverAcceptCard/>
        <DriverAcceptCard/>
        <DriverAcceptCard/>
      </div>
    </div>
  );
}
