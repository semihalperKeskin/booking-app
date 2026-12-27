import { Type } from 'class-transformer';
import {
  IsDefined,
  IsISO8601,
  IsIn,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export const START_TIMES = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
];

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export class DateRequestDto {
  @Matches(DAY)
  @IsISO8601({ strict: true })
  date: string;
}

export class UserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  lastName: string;

  @Matches(/^\+?\d{10,15}$/)
  phoneNumber: string;
  appointment: BookingRequestDto[];
}

export class BookingRequestDto extends DateRequestDto {
  @IsIn(START_TIMES)
  startTime: string;

  @IsString()
  endTime: string;

  @IsDefined()
  @ValidateNested()
  @Type(() => UserDto)
  user: UserDto;
}
