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
import { SkeletonBookingRulesService } from './skeleton-booking-rules.service';
import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonEmailNotificationService } from './skeleton-email-notification.service';
import { SkeletonSmsNotificationService } from './skeleton-sms-notification.service';
import { SkeletonStripeService } from './stripe.service';

@Controller('skeleton')
@UseGuards(TenantGuard)
export class SkeletonController {
  constructor(
    private readonly skeletonCompanyService: SkeletonCompanyService,
    private readonly skeletonStripeService: SkeletonStripeService,
    private readonly skeletonBookingRulesService: SkeletonBookingRulesService,
    private readonly skeletonEmailNotificationService: SkeletonEmailNotificationService,
    private readonly skeletonSmsNotificationService: SkeletonSmsNotificationService
  ) {}

  @Get('companies/:id')
  async getCompanyById(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Query('includeManagers', new ParseBoolPipe({ optional: true }))
    includeManagers?: boolean
  ) {
    return await this.skeletonCompanyService.getCompanyById(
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
    const company = await this.skeletonCompanyService.getCompanyByUserId(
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
      await this.skeletonCompanyService.getCompanyBySubdomain(subdomain);
    return company;
  }

  @Get('companies/subdomain/:subdomain/theme')
  async getThemeBySubdomain(
    @Param('subdomain') subdomain: Company['subdomain']
  ) {
    const theme =
      await this.skeletonCompanyService.getThemeBySubdomain(subdomain);
    return theme;
  }

  @Get('companies/database-url/id/:id')
  async getDatabaseUrlById(
    @Param('id', ParseIntPipe) id: DatabaseConfig['id']
  ) {
    const databaseUrl =
      await this.skeletonCompanyService.getDatabaseUrlById(id);
    return databaseUrl;
  }

  @Get('companies/database-url/:subdomain')
  async getDatabaseUrl(@Param('subdomain') subdomain: Company['subdomain']) {
    const databaseUrl =
      await this.skeletonCompanyService.getDatabaseUrl(subdomain);
    return databaseUrl;
  }

  @Get('stripe-gateway-config')
  async getStripeGatewayConfig(@Query('tenantId') tenantId: string) {
    return await this.skeletonStripeService.getStripeGatewayConfig(tenantId);
  }

  @Get('booking-rules/:tenantId')
  async getBookingRulesByTenantId(@Param('tenantId') tenantId: string) {
    return await this.skeletonBookingRulesService.getBookingRulesByTenantId(
      tenantId
    );
  }

  @Get('email-notifications/:tenantId')
  async getEmailNotificationByTenantIdAndNotificationEventName(
    @Param('tenantId') tenantId: string,
    @Query('notificationEventName')
    notificationEventName: NotificationEvent['name']
  ) {
    return await this.skeletonEmailNotificationService.getEmailNotificationByTenantIdAndNotificationEventName(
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
    return await this.skeletonSmsNotificationService.getSmsNotificationByTenantIdAndNotificationEventName(
      tenantId,
      notificationEventName
    );
  }
}
