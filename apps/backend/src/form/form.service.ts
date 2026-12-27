import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { BookingRequestDto } from './dto';
import { Prisma } from '../../generated/prisma/client';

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
    const [hour, minute] = data.startTime.split(':').map(Number);
    const end = hour * 60 + minute + 30;
    const pad = (n: number) => String(n).padStart(2, '0');

    try {
      await this.prisma.appointment.create({
        data: {
          date: new Date(data.date),
          startTime: data.startTime,
          endTime: `${pad(Math.floor(end / 60))}:${pad(end % 60)}`,
          user: { create: { ...data.user } },
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Bu saat dolu.');
      }
      throw error;
    }

    return true;
  }
}
