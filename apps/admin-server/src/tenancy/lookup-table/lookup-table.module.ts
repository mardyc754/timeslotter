import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { LookupTableController } from './lookup-table.controller';
import { LookupTableService } from './lookup-table.service';

@Module({
  imports: [ReservationAppApiModule],
  providers: [LookupTableService],
  exports: [LookupTableService],
  controllers: [LookupTableController]
})
export class LookupTableModule {}
