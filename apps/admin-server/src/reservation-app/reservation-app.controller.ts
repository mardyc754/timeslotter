import {
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Query,
  UseGuards
} from '@nestjs/common';
import {
  Company,
  DatabaseConfig,
  Manager,
  NotificationEvent
} from '@timeslotter/db-admin';

import { TenantGuard } from './guards/tenant.guard';
import { ReservationAppBookingRulesService } from './reservation-app-booking-rules.service';
import { ReservationAppCompanyService } from './reservation-app-company.service';
import { ReservationAppEmailNotificationService } from './reservation-app-email-notification.service';
import { ReservationAppSmsNotificationService } from './reservation-app-sms-notification.service';
import { ReservationAppStripeService } from './stripe.service';

@Controller('reservation-app')
@UseGuards(TenantGuard)
export class ReservationAppController {
  constructor(
    private readonly reservationAppCompanyService: ReservationAppCompanyService,
    private readonly reservationAppStripeService: ReservationAppStripeService,
    private readonly reservationAppBookingRulesService: ReservationAppBookingRulesService,
    private readonly reservationAppEmailNotificationService: ReservationAppEmailNotificationService,
    private readonly reservationAppSmsNotificationService: ReservationAppSmsNotificationService
  ) {}

  @Get('companies/:id')
  async getCompanyById(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Query('includeManagers', new ParseBoolPipe({ optional: true }))
    includeManagers?: boolean
  ) {
    return await this.reservationAppCompanyService.getCompanyById(
      id,
      includeManagers
    );
  }

  @Get('companies/user/:userId')
  async getCompanyByUserId(
    @Param('userId', ParseIntPipe) userId: Manager['id'],
    @Query('includeManagers', new ParseBoolPipe({ optional: true }))
    includeManagers?: boolean
  ) {
    const company = await this.reservationAppCompanyService.getCompanyByUserId(
      userId,
      includeManagers
    );
    return company;
  }

  @Get('companies/subdomain/:subdomain')
  async getCompanyBySubdomain(
    @Param('subdomain') subdomain: Company['subdomain']
  ) {
    const company =
      await this.reservationAppCompanyService.getCompanyBySubdomain(subdomain);
    return company;
  }

  @Get('companies/subdomain/:subdomain/theme')
  async getThemeBySubdomain(
    @Param('subdomain') subdomain: Company['subdomain']
  ) {
    const theme =
      await this.reservationAppCompanyService.getThemeBySubdomain(subdomain);
    return theme;
  }

  @Get('companies/database-url/id/:id')
  async getDatabaseUrlById(
    @Param('id', ParseIntPipe) id: DatabaseConfig['id']
  ) {
    const databaseUrl =
      await this.reservationAppCompanyService.getDatabaseUrlById(id);
    return databaseUrl;
  }

  @Get('companies/database-url/:subdomain')
  async getDatabaseUrl(@Param('subdomain') subdomain: Company['subdomain']) {
    const databaseUrl =
      await this.reservationAppCompanyService.getDatabaseUrl(subdomain);
    return databaseUrl;
  }

  @Get('stripe-gateway-config')
  async getStripeGatewayConfig(@Query('tenantId') tenantId: string) {
    return await this.reservationAppStripeService.getStripeGatewayConfig(
      tenantId
    );
  }

  @Get('booking-rules/:tenantId')
  async getBookingRulesByTenantId(@Param('tenantId') tenantId: string) {
    return await this.reservationAppBookingRulesService.getBookingRulesByTenantId(
      tenantId
    );
  }

  @Get('email-notifications/:tenantId')
  async getEmailNotificationByTenantIdAndNotificationEventName(
    @Param('tenantId') tenantId: string,
    @Query('notificationEventName')
    notificationEventName: NotificationEvent['name']
  ) {
    return await this.reservationAppEmailNotificationService.getEmailNotificationByTenantIdAndNotificationEventName(
      tenantId,
      notificationEventName
    );
  }

  @Get('sms-notifications/:tenantId')
  async getSmsNotificationByTenantIdAndNotificationEventName(
    @Param('tenantId') tenantId: string,
    @Query('notificationEventName')
    notificationEventName: NotificationEvent['name']
  ) {
    return await this.reservationAppSmsNotificationService.getSmsNotificationByTenantIdAndNotificationEventName(
      tenantId,
      notificationEventName
    );
  }
}
