import { CircleCheckBig } from "lucide-react";

function Confirmation({ setStep }: { setStep: (step: number) => void }) {
  return (
    <div className="text-center p-6">
      <CircleCheckBig className="mx-auto text-green-500 mb-4" size={64} />
      <h2 className="text-2xl font-bold text-green-500 mb-4">
        Booking Confirmed!
      </h2>
      <p className="text-gray-700">
        Thank you for your booking. We look forward to seeing you!
      </p>
      <button
        onClick={() => setStep(0)}
        className="mt-6 rounded-lg bg-gray-900 py-2 px-4 font-semibold text-white transition hover:bg-gray-800 cursor-pointer"
      >
        Make Another Booking
      </button>
    </div>
  );
}

export default Confirmation;
