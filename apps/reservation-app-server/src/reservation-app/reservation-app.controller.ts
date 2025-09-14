import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Query,
  UsePipes
} from '@nestjs/common';
import {
  type Address,
  addressSchema
} from '@timeslotter/validation-schemas/api/address';
import {
  type GetHolidaysQueryType,
  getHolidaysQuerySchema
} from '@timeslotter/validation-schemas/api/dates';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { getHolidaysForYear } from '@/utils/holidays';

@Controller('reservation-app')
export class ReservationAppController {
  @Get('dates/holidays')
  @UsePipes(new ZodValidationPipe(getHolidaysQuerySchema))
  getHolidays(@Query() query: GetHolidaysQueryType) {
    const { year } = query;

    return getHolidaysForYear(year ? parseInt(year) : new Date().getFullYear());
  }

  @Post('addresses/check')
  @UsePipes(new ZodValidationPipe(addressSchema.omit({ id: true, city: true })))
  async validateAddress(@Body() body: Omit<Address, 'id'>) {
    const address = body;

    if (address) {
      return address;
    } else {
      throw new BadRequestException({ message: 'Invalid post code' });
    }
  }
}
