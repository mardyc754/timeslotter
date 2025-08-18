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
  UsePipes
} from '@nestjs/common';
import {
  EmailNotification,
  Employee,
  Frequency,
  NotificationEvent,
  Service,
  ServiceExtraRequirement,
  Status,
  VisitPart
} from '@timeslotter/skeleton-db';
import {
  type UpdateStripeServicesForNewGatewayConfigData,
  updateStripeServicesForNewGatewayConfigSchema
} from '@timeslotter/validation-schemas/api/payment';
import {
  type EmailNotificationEventData,
  emailNotificationEventDataSchema
} from '@timeslotter/validation-schemas/forms/email';
import {
  type BackendCreateEmployeeData,
  type BackendEmployeeChangeData,
  backendChangeEmployeeDataSchema,
  backendCreateEmployeeSchema
} from '@timeslotter/validation-schemas/forms/employee';
import {
  type CreateOrChangeFrequencyData,
  createOrChangeFrequencySchema
} from '@timeslotter/validation-schemas/forms/frequency';
import {
  type BackendChangeServiceData,
  type BackendCreateServiceData,
  type GetAllServicesQueryType,
  backendChangeServiceDataSchema,
  backendCreateServiceSchema,
  getAllServicesQuerySchema
} from '@timeslotter/validation-schemas/forms/service';
import {
  type ParsedCreateServiceExtraRequirementData,
  parsedCreateServiceExtraRequirementSchema
} from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';
import {
  type SmsNotificationData,
  smsNotificationSchema
} from '@timeslotter/validation-schemas/forms/sms';
import { omit } from 'lodash';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { AdminEmployeeService } from './admin-employee.service';
import { AdminFrequencyService } from './admin-frequency.service';
import { AdminServiceExtraRequirementsService } from './admin-service-extra-requirements.service';
import { AdminServiceService } from './admin-service.service';
import { AdminVisitPartService } from './admin-visit-part.service';
import { EmailNotificationConfigService } from './email-notification-config.service';
import { LookupTableService } from './lookup-table.service';
import { SmsNotificationConfigService } from './sms-notification-config.service';
import { StripeConnectionService } from './stripe-connection.service';

@Controller('admin')
@UseGuards(AdminJwtGuard)
export class AdminController {
  constructor(
    private emailNotificationConfigService: EmailNotificationConfigService,
    private lookupTableService: LookupTableService,
    private smsNotificationConfigService: SmsNotificationConfigService,
    private stripeProductService: StripeConnectionService,
    private adminServiceService: AdminServiceService,
    private adminEmployeeService: AdminEmployeeService,
    private adminVisitPartService: AdminVisitPartService,
    private adminServiceExtraRequirementsService: AdminServiceExtraRequirementsService,
    private adminFrequencyService: AdminFrequencyService
  ) {}

  @Get('email-notification-config/:notificationEventId')
  async getEmailNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id']
  ) {
    return await this.emailNotificationConfigService.getEmailNotificationConfig(
      notificationEventId
    );
  }

  @Put('email-notification-config/:notificationEventId')
  async createOrUpdateEmailNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Body(new ZodValidationPipe(emailNotificationEventDataSchema))
    body: EmailNotificationEventData
  ) {
    return await this.emailNotificationConfigService.createOrUpdateEmailNotificationConfig(
      notificationEventId,
      body
    );
  }

  @Post('lookup-tables')
  @HttpCode(201)
  async fillLookupTablesWithData() {
    return await this.lookupTableService.fillLookupTablesWithData();
  }

  @Get('lookup-tables/notification-events')
  async getAllNotificationEvents() {
    return await this.lookupTableService.getAllNotificationEvents();
  }

  @Get('sms-notification-config/:notificationEventId')
  async getSmsNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.smsNotificationConfigService.getSmsNotificationConfig(
      notificationEventId
    );
  }

  @Put('sms-notification-config/:notificationEventId')
  async createOrUpdateSmsNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: NotificationEvent['id'],
    @Body(new ZodValidationPipe(smsNotificationSchema))
    body: SmsNotificationData
  ) {
    return await this.smsNotificationConfigService.createOrUpdateSmsNotificationConfig(
      notificationEventId,
      body
    );
  }

  @Put('stripe-connection')
  async updateServicesToGatewayConfig(
    @Headers('x-tenant-id') tenantId: string,
    @Body(new ZodValidationPipe(updateStripeServicesForNewGatewayConfigSchema))
    payload: UpdateStripeServicesForNewGatewayConfigData
  ) {
    return await this.stripeProductService.updateServicesToGatewayConfig(
      tenantId,
      payload
    );
  }

  @Put('stripe-connection/connect')
  async connectAllServicesToGatewayConfig(
    @Headers('x-tenant-id') tenantId: string
  ) {
    return await this.stripeProductService.connectAllServicesToGatewayConfig(
      tenantId
    );
  }

  @Put('stripe-connection/disconnect')
  async disconnectAllServicesFromGatewayConfig(
    @Headers('x-tenant-id') tenantId: string
  ) {
    return await this.stripeProductService.disconnectAllServicesFromGatewayConfig(
      tenantId
    );
  }

  @Get('services')
  @UsePipes(new ZodValidationPipe(getAllServicesQuerySchema))
  async getAllServices(@Query() query?: GetAllServicesQueryType) {
    return await this.adminServiceService.getAllServices(query);
  }

  @Post('services')
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(backendCreateServiceSchema))
  async createService(@Body() body: BackendCreateServiceData) {
    return await this.adminServiceService.createService(body);
  }

  @Get('services/:id')
  async getServiceById(@Param('id', ParseIntPipe) id: number) {
    return await this.adminServiceService.getServiceById(id);
  }

  @Put('services/:id')
  async changeServiceData(
    @Param('id', ParseIntPipe) id: Service['id'],
    @Body(new ZodValidationPipe(backendChangeServiceDataSchema))
    body: BackendChangeServiceData
  ) {
    return await this.adminServiceService.changeServiceData(id, body);
  }

  @Get('service-extra-requirements')
  async getAllServiceExtraRequirements() {
    return await this.adminServiceExtraRequirementsService.getAllServiceExtraRequirements();
  }

  @Post('service-extra-requirements')
  @HttpCode(201)
  async createServiceExtraRequirement(
    @Body(new ZodValidationPipe(parsedCreateServiceExtraRequirementSchema))
    body: ParsedCreateServiceExtraRequirementData
  ) {
    return await this.adminServiceExtraRequirementsService.createServiceExtraRequirement(
      body
    );
  }

  @Get('service-extra-requirements/:id')
  async getServiceExtraRequirementById(
    @Param('id', ParseIntPipe) id: ServiceExtraRequirement['id']
  ) {
    return await this.adminServiceExtraRequirementsService.getServiceExtraRequirementById(
      id
    );
  }

  @Put('service-extra-requirements/:id')
  async changeServiceExtraRequirementData(
    @Param('id', ParseIntPipe) id: ServiceExtraRequirement['id'],
    @Body(new ZodValidationPipe(parsedCreateServiceExtraRequirementSchema))
    body: ParsedCreateServiceExtraRequirementData
  ) {
    return await this.adminServiceExtraRequirementsService.changeServiceExtraRequirementData(
      id,
      body
    );
  }

  @Get('employees')
  async getAllEmployees(
    @Query('includeVisits', ParseBoolPipe) includeVisits?: boolean
  ) {
    if (includeVisits) {
      return await this.adminEmployeeService.getAllEmployeesWithVisitParts();
    }
    return await this.adminEmployeeService.getAllEmployees();
  }

  @Get('employees/:id')
  async getEmployeeById(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Query('includeServices', ParseBoolPipe) includeServices?: boolean,
    @Query('includeVisits', ParseBoolPipe) includeVisits?: boolean,
    @Query('includeRating', ParseBoolPipe) includeRating?: boolean
  ) {
    if (includeServices) {
      return await this.adminEmployeeService.getEmployeeWithServices(id);
    }

    return await this.adminEmployeeService.getEmployeeById(
      id,
      includeRating,
      includeVisits
    );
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
    @Body(new ZodValidationPipe(backendCreateEmployeeSchema))
    data: BackendCreateEmployeeData
  ) {
    return await this.adminEmployeeService.createEmployee(
      omit(data, 'confirmPassword')
    );
  }

  @Put('employees/:id')
  @HttpCode(201)
  async changeEmployeeData(
    @Param('id', ParseIntPipe) id: Employee['id'],
    @Body(new ZodValidationPipe(backendChangeEmployeeDataSchema))
    data: BackendEmployeeChangeData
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

  @Get('frequencies')
  async getAllFrequencies() {
    return await this.adminFrequencyService.getAllFrequencies();
  }

  @Get('frequencies/:id')
  async getFrequencyById(@Param('id', ParseIntPipe) id: Frequency['id']) {
    return await this.adminFrequencyService.getFrequencyById(id);
  }

  @Post('frequencies')
  async createFrequency(
    @Body(new ZodValidationPipe(createOrChangeFrequencySchema))
    body: CreateOrChangeFrequencyData
  ) {
    return await this.adminFrequencyService.createFrequency(body);
  }

  @Put('frequencies/:id')
  async changeFrequencyData(
    @Param('id', ParseIntPipe) id: Frequency['id'],
    @Body(new ZodValidationPipe(createOrChangeFrequencySchema))
    body: CreateOrChangeFrequencyData
  ) {
    return await this.adminFrequencyService.changeFrequencyData(id, body);
  }
}
