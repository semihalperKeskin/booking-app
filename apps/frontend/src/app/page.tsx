import StepForm from "@/components/StepForm";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 font-sans">
      <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex h-20 items-center justify-center bg-gray-900">
          <h1 className="text-2xl font-bold tracking-wide text-white">
            SPA & Wellness Booking
          </h1>
        </div>

        <div className="p-6 sm:p-10">
          <StepForm />
        </div>
      </div>
    </div>
  );
}
