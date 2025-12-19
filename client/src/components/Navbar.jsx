import { Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/ContextApi";

export default function Navbar() {
  const { user } = useAppContext();

  return (
    <div className="bg-primary text-white py-6 flex justify-between px-10">
      <div className="flex items-center gap-2">
        <Truck />
        <h1 className="font-black">
          MY <span className="text-secondary">TRUCKS</span>
        </h1>
      </div>

      {user && (
        <div className="flex gap-4 text-sm font-thin">
          <Link to="/book" className="hover:text-secondary transition-all  ease-in-out">Book</Link>
          <Link to="/history" className="hover:text-secondary transition-all  ease-in-out" >History</Link>
        </div>
      )}
    </div>
  );
}
