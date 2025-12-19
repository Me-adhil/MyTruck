import BookingHistoryCard from "../components/BookingHistoryCard";

export default function History() {
  return (
    <div className="bg-primary px-10 h-screen ">
      <h2 className="text-xl font-semibold   text-white">Booking History</h2>
      <div className="py-6 space-y-3">
        <BookingHistoryCard/>
        <BookingHistoryCard/>
        <BookingHistoryCard/>
        <BookingHistoryCard/>
      </div>
    </div>
  );
}
