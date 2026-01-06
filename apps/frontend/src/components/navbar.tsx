import { HousePlus } from "lucide-react";

function Navbar() {
  return (
    <div>
      <nav className="flex items-center gap-3 justify-center w-full p-4">
        <HousePlus />
        <h1 className="text-2xl font-bold">Booking App</h1>
      </nav>
    </div>
  );
}

export default Navbar;
