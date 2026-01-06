export class DateRequestDto {
  date: string;
}

export class SlotsRequestDto {
  startTime: string;
}

export class User {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  appointment: BookingRequestDto[];
}

export class BookingRequestDto {
  date: string;
  startTime: string;
  endTime: string;
  user: User;
}
