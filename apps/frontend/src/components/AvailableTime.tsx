import { TimeSlot } from "@/types/booking";
import { timeSlots } from "@/lib/timeSlots";

function AvailableTime({
  availableSlots,
  selectedSlot,
  setSelectedSlot,
}: {
  availableSlots: TimeSlot[];
  selectedSlot: number | null;
  setSelectedSlot: (index: number | null) => void;
}) {
  const availableTimes = availableSlots.map((slot) => slot.startTime);

  const updatedSlots = timeSlots.map((slot) => {
    if (availableTimes.includes(slot.startTime)) {
      return { ...slot, available: false };
    }
    return slot;
  });

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {updatedSlots.map((slot, index) => (
          <button
            key={index}
            onClick={() =>
              setSelectedSlot(selectedSlot === index ? null : index)
            }
            className={`border rounded-md ${
              !slot.available
                ? "bg-amber-400"
                : selectedSlot === index
                  ? "bg-blue-400 cursor-pointer"
                  : "bg-green-400 cursor-pointer"
            } text-white font-bold p-1`}
            disabled={!slot.available}
          >
            {slot.startTime} - {slot.endTime}
          </button>
        ))}
      </div>
    </div>
  );
}

export default AvailableTime;
