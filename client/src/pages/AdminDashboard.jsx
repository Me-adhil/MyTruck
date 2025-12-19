export default function AdminDashboard() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Admin Dashboard</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">Drivers: 12</div>
        <div className="bg-white p-4 rounded shadow">Bookings: 45</div>
        <div className="bg-white p-4 rounded shadow">Revenue: ₹56,000</div>
      </div>
    </div>
  );
}
