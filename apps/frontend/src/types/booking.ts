export type BookingFormInputs = {
  firstName: string;
  lastName: string;
  phoneNumber: number;
};

export type TimeSlot = {
  startTime: string;
  endTime: string;
  available: boolean;
};
