import { NewDatabaseInterceptor } from '@/database-info/new-database.interceptor';
import { User } from '@/user/auth/decorators/user.decorator';
import { AdminJwtGuard } from '@/user/auth/guards/admin-jwt.guard';
import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
  UsePipes
} from '@nestjs/common';
import {
  EmailNotification,
  Employee,
  NotificationEvent,
  Service,
  Status,
  VisitPart
} from '@prisma/client';
import { omit } from 'lodash';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  Company,
  CreateLookupTableData,
  EmailNotificationUpsertData,
  SmsNotificationUpsertData,
  createLookupTableSchema,
  emailNotificationUpsertSchema,
  smsNotificationUpsertSchema
} from '@/schemas/company';
import {
  EmployeeChangeData,
  EmployeeCreationData,
  changeEmployeeDataSchema,
  employeeCreationSchema
} from '@/schemas/employee';
import {
  UpdateStripeServicesForNewGatewayConfigData,
  updateStripeServicesForNewGatewayConfigSchema
} from '@/schemas/payment';
import {
  ChangeServiceData,
  CreateServiceData,
  GetAllServicesQueryType,
  changeServiceDataSchema,
  createServiceSchema,
  getAllServicesQuerySchema
} from '@/schemas/service';

import { AdminEmployeeService } from './admin-employee.service';
import { AdminServiceService } from './admin-service.service';
import { AdminVisitPartService } from './admin-visit-part.service';
import { EmailNotificationConfigService } from './email-notification-config.service';
import { LookupTableService } from './lookup-table.service';
import { SmsNotificationConfigService } from './sms-notification-config.service';
import { StripeServiceConnectionService } from './stripe-service-connection.service';

@Controller('admin')
@UseGuards(AdminJwtGuard)
export class AdminController {
  constructor(
    private emailNotificationConfigService: EmailNotificationConfigService,
    private lookupTableService: LookupTableService,
    private smsNotificationConfigService: SmsNotificationConfigService,
    private stripeProductService: StripeServiceConnectionService,
    private adminServiceService: AdminServiceService,
    private adminEmployeeService: AdminEmployeeService,
    private adminVisitPartService: AdminVisitPartService
  ) {}

  @Get('email-notification-config/:companyId/:notificationEventId')
  async getEmailNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id']
  ) {
    return await this.emailNotificationConfigService.getEmailNotificationConfig(
      notificationEventId
    );
  }

  @Put('email-notification-config/:companyId/:notificationEventId')
  async createOrUpdateEmailNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Body(new ZodValidationPipe(emailNotificationUpsertSchema))
    body: EmailNotificationUpsertData
  ) {
    return await this.emailNotificationConfigService.createOrUpdateEmailNotificationConfig(
      notificationEventId,
      body
    );
  }

  @Post('lookup-tables')
  @UseInterceptors(NewDatabaseInterceptor)
  @HttpCode(201)
  async fillLookupTablesWithData(
    @Body(new ZodValidationPipe(createLookupTableSchema))
    body: CreateLookupTableData
  ) {
    return await this.lookupTableService.fillLookupTablesWithData(
      body.subdomain
    );
  }

  @Get('lookup-tables/notification-events')
  async getAllNotificationEvents(@User('subdomain') subdomain: string) {
    return await this.lookupTableService.getAllNotificationEvents(subdomain);
  }

  @Get('sms-notification-config/:companyId/:notificationEventId')
  async getSmsNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.smsNotificationConfigService.getSmsNotificationConfig(
      companyId,
      notificationEventId
    );
  }

  @Put('sms-notification-config/:companyId/:notificationEventId')
  async createOrUpdateSmsNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: Company['id'],
    @Body(new ZodValidationPipe(smsNotificationUpsertSchema))
    body: SmsNotificationUpsertData
  ) {
    return await this.smsNotificationConfigService.createOrUpdateSmsNotificationConfig(
      companyId,
      notificationEventId,
      body
    );
  }

  @Put('stripe-service-connection/:companyId')
  async updateServicesToGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Body(new ZodValidationPipe(updateStripeServicesForNewGatewayConfigSchema))
    payload: UpdateStripeServicesForNewGatewayConfigData
  ) {
    return await this.stripeProductService.updateServicesToGatewayConfig(
      companyId,
      payload
    );
  }

  @Put('stripe-service-connection/:companyId/connect')
  async connectAllServicesToGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: number
  ) {
    return await this.stripeProductService.connectAllServicesToGatewayConfig(
      companyId
    );
  }

  @Put('stripe-service-connection/:companyId/disconnect')
  async disconnectAllServicesFromGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: number
  ) {
    return await this.stripeProductService.disconnectAllServicesFromGatewayConfig(
      companyId
    );
  }

  @Get('services')
  @UsePipes(new ZodValidationPipe(getAllServicesQuerySchema))
  async getAllServices(@Query() query?: GetAllServicesQueryType) {
    return await this.adminServiceService.getAllServices(query);
  }

  @Get('services/:id')
  async getServiceById(@Param('id', ParseIntPipe) id: number) {
    return await this.adminServiceService.getServiceById(id);
  }

  @Post('services')
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createServiceSchema))
  async createService(@Body() body: CreateServiceData) {
    return await this.adminServiceService.createService(body);
  }

  @Put('services/:id')
  async changeServiceData(
    @Param('id', ParseIntPipe) id: Service['id'],
    @Body(new ZodValidationPipe(changeServiceDataSchema))
    body: ChangeServiceData
  ) {
    return await this.adminServiceService.changeServiceData(id, body);
  }

  @Get('employees')
  async getAllEmployees() {
    return await this.adminEmployeeService.getAllEmployees();
  }

  @Get('employees/:id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('includeServices', ParseBoolPipe) includeServices?: boolean
  ) {
    if (includeServices) {
      return await this.adminEmployeeService.getEmployeeWithServices(id);
    }

    return await this.adminEmployeeService.getEmployeeById(id);
  }

  @Get('employees/:id/reservations')
  async getEmployeeReservations(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.adminEmployeeService.getReservationsAssignedToEmployee(
      id,
      {
        status
      }
    );
  }

  @Get('employees/:id/visit-parts')
  async getEmployeeVisitParts(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('status') status: Status
  ) {
    return await this.adminEmployeeService.getEmployeeVisitParts(id, status);
  }

  @Post('employees')
  @HttpCode(201)
  async createEmployee(
    @Body(new ZodValidationPipe(employeeCreationSchema))
    data: EmployeeCreationData
  ) {
    return await this.adminEmployeeService.createEmployee(
      omit(data, 'confirmPassword')
    );
  }

  @Put('employees/:id')
  @HttpCode(201)
  async changeEmployeeData(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body(new ZodValidationPipe(changeEmployeeDataSchema))
    data: EmployeeChangeData
  ) {
    return await this.adminEmployeeService.changeEmployeeData(id, data);
  }

  @Get('visit-parts/:id')
  async getVisitPartById(@Param('id', ParseIntPipe) id: VisitPart['id']) {
    return await this.adminVisitPartService.getVisitPartById(id);
  }

  @Put('visit-parts/:id/cancel')
  async cancelVisitPart(
    @Param('id', ParseIntPipe) id: VisitPart['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.adminVisitPartService.cancelVisitPart(id, headers);
  }
}
