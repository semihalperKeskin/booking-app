import { BookingFormInputs } from "@/types/booking";
import { timeSlots } from "@/lib/timeSlots";

function BookingDetails({
  date,
  selectedSlot,
  formData,
}: {
  date: Date;
  selectedSlot: number;
  formData: BookingFormInputs;
}) {
  const selectedSlotTime =
    selectedSlot !== null ? timeSlots[selectedSlot] : null;

  return (
    <div className="max-w-md mx-auto mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        Booking Details
      </h2>

      <div className="space-y-3 text-sm text-gray-700">
        <div className="flex justify-between">
          <span className="font-medium text-gray-500">Date</span>
          <span>{date ? date.toDateString() : "-"}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-500">Time Slot</span>
          <span
            className={
              selectedSlotTime
                ? "font-semibold text-green-600"
                : "font-semibold text-red-500"
            }
          >
            {selectedSlotTime
              ? `${selectedSlotTime.startTime} - ${selectedSlotTime.endTime}`
              : "No slot selected"}
          </span>
        </div>

        <hr className="my-2" />

        <div className="flex justify-between">
          <span className="font-medium text-gray-500">First Name</span>
          <span>{formData?.firstName || "-"}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-500">Last Name</span>
          <span>{formData?.lastName || "-"}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-medium text-gray-500">Phone</span>
          <span>{formData?.phoneNumber || "-"}</span>
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;
