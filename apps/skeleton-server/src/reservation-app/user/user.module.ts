import { Module } from '@nestjs/common';

import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { ClientModule } from './client/client.module';
import { EmployeeModule } from './employee/employee.module';

@Module({
  imports: [ClientModule, EmployeeModule, AuthModule],
  exports: [ClientModule, EmployeeModule, AuthModule],
  controllers: [AuthController]
})
export class UserModule {}
