"use client";

import { useEffect, useState } from "react";
import BookingForm from "./BookingForm";
import { DatePicker } from "./DatePicker";
import AvailableTime from "./AvailableTime";
import { apiFetch } from "@/lib/api";
import BookingDetails from "./BookingDetails";
import { BookingFormInputs, TimeSlot } from "@/types/booking";
import { timeSlots } from "@/lib/timeSlots";
import Confirmation from "./Confirmation";

const toDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function StepForm() {
  const [step, setStep] = useState(0);
  const [date, setDate] = useState<Date>();
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [formData, setFormData] = useState<BookingFormInputs | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

  const steps = ["Select Date", "Select Time", "Your Details", "Summary"];

  useEffect(() => {
    const fetchAvailableSlots = async () => {
      const data = await apiFetch("/form/date", {
        method: "POST",
        body: JSON.stringify({ date: toDay(date!) }),
      });
      setAvailableSlots(Array.isArray(data) ? data : []);
    };
    fetchAvailableSlots();
  }, [date]);

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return <DatePicker date={date!} setDate={setDate} />;
      case 1:
        return (
          <AvailableTime
            availableSlots={availableSlots}
            selectedSlot={selectedSlot}
            setSelectedSlot={setSelectedSlot}
          />
        );
      case 2:
        return <BookingForm setFormData={setFormData} setStep={setStep} />;
      case 3:
        return (
          <BookingDetails
            date={date!}
            selectedSlot={selectedSlot!}
            formData={formData!}
          />
        );
      case 4:
        return <Confirmation setStep={setStep} />;
    }
  };

  const handleNext = async () => {
    if ((step === 0 && !date) || (step === 1 && selectedSlot === null)) {
      alert("Please select");
      return;
    }

    if (step === 0) {
      const formattedDate = date!.toISOString().split("T")[0];
      const data = await apiFetch("/form/date", {
        method: "POST",
        body: JSON.stringify({ date: formattedDate }),
      });
      setAvailableSlots(Array.isArray(data) ? data : []);
    }

    setStep((prev) => prev + 1);
  };

  const handleSubmit = async () => {
    if (!formData || !date || selectedSlot === null) {
      alert("Incomplete booking information.");
      return;
    }

    const data = await apiFetch("/form/booking", {
      method: "POST",
      body: JSON.stringify({
        user: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phoneNumber: formData.phoneNumber,
        },
        date: toDay(date),
        startTime: timeSlots[selectedSlot].startTime,
        endTime: timeSlots[selectedSlot].endTime,
      }),
    });

    if (data === true) {
      alert("Booking created successfully!");
      setStep(0);
      setDate(undefined);
      setAvailableSlots([]);
      setFormData(null);
      setSelectedSlot(null);

      setStep(step + 1);
    } else {
      alert("Failed to create booking. Please try again.");
    }
  };

  return (
    <div className="flex flex-col">
      <div className="mb-8 flex items-center justify-between">
        {step !== 4 &&
          steps.map((label, index) => (
            <div key={index} className="flex flex-1 flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition
              ${
                step === index
                  ? "bg-gray-900 text-white"
                  : step > index
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-600"
              }`}
              >
                {index + 1}
              </div>
              <span
                className={`mt-2 text-xs text-center
              ${
                step === index ? "font-semibold text-gray-900" : "text-gray-400"
              }`}
              >
                {label}
              </span>
            </div>
          ))}
      </div>

      <div className="min-h-55">{renderStepContent()}</div>

      {step === 3 && (
        <button
          onClick={() => handleSubmit()}
          className="w-full rounded-lg bg-green-500 py-2 font-semibold text-white transition hover:bg-green-600 cursor-pointer"
        >
          Create Booking
        </button>
      )}

      <div className="mt-8 flex gap-4">
        {step !== 0 && step !== 4 && (
          <button
            onClick={() => setStep(step - 1)}
            className="w-full rounded-lg border border-gray-300 py-2 text-gray-700 transition hover:bg-gray-100 cursor-pointer"
          >
            Back
          </button>
        )}

        {step < 2 && step < 4 && (
          <button
            onClick={handleNext}
            className="w-full rounded-lg bg-gray-900 py-2 font-semibold text-white transition hover:bg-gray-800 cursor-pointer"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}

export default StepForm;
