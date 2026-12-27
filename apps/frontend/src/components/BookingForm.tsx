"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { BookingFormInputs } from "@/types/booking";

const inputStyle =
  "border-2 border-gray-300 rounded-lg p-1 focus:outline-none focus:border-gray-600";

export default function BookingForm({
  setFormData,
  setStep,
}: {
  setFormData: (data: BookingFormInputs) => void;
  setStep: (step: number) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormInputs>();

  const onSubmit: SubmitHandler<BookingFormInputs> = (data) => {
    setFormData(data);
    setStep(3);
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col">
        <label>
          First Name<span className="text-red-500 text-xs">*</span>
        </label>
        <input
          className={inputStyle}
          placeholder="Guillermo"
          {...register("firstName", {
            required: true,
          })}
        />
        {errors.firstName && (
          <span className="text-red-500 text-sm">This field is required</span>
        )}
      </div>

      <div className="flex flex-col">
        <label>
          Last Name<span className="text-red-500 text-xs">*</span>
        </label>
        <input
          className={inputStyle}
          placeholder="Rauch"
          {...register("lastName", { required: true })}
        />
        {errors.lastName && (
          <span className="text-red-500 text-sm">This field is required</span>
        )}
      </div>

      <div className="flex flex-col">
        <label>
          Phone Number<span className="text-red-500 text-xs">*</span>
        </label>
        <input
          type="tel"
          placeholder="5341231212"
          className={inputStyle}
          {...register("phoneNumber", {
            required: true,
            pattern: /^\+?\d{10,15}$/,
          })}
          maxLength={10}
        />
        {errors.phoneNumber && (
          <span className="text-red-500 text-sm">
            This field is required (numbers only)
          </span>
        )}
      </div>
      <button
        type="submit"
        className="mt-4 w-full rounded-lg bg-gray-900 py-2 font-semibold text-white transition hover:bg-gray-800 cursor-pointer"
      >
        Show Details
      </button>
    </form>
  );
}
