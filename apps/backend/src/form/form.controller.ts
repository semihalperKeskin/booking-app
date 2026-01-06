import { Body, Controller, Post } from '@nestjs/common';
import { FormService } from './form.service';
import { BookingRequestDto, DateRequestDto } from './dto';

@Controller('form')
export class FormController {
  constructor(private readonly formService: FormService) {}

  @Post('date')
  async getAvailableSlots(@Body() body: DateRequestDto) {
    return await this.formService.getAvailableDate(body.date);
  }

  @Post('booking')
  async createBooking(@Body() body: BookingRequestDto) {
    return await this.formService.createBooking(body);
  }
}
