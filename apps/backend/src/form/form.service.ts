import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { BookingRequestDto } from './dto';

@Injectable()
export class FormService {
  constructor(private prisma: PrismaService) {}

  async getAvailableDate(dateString: string) {
    const bookAvailableSlots = await this.prisma.appointment.findMany({
      where: { date: new Date(dateString) },
      select: { startTime: true },
    });

    return bookAvailableSlots.map((slot) => ({
      startTime: slot.startTime,
      available: false,
    }));
  }

  async createBooking(data: BookingRequestDto) {
    await this.prisma.appointment.create({
      data: {
        date: new Date(data.date),
        startTime: data.startTime,
        endTime: data.endTime,
        user: {
          create: {
            ...data.user,
          },
        },
      },
    });

    return true;
  }
}
