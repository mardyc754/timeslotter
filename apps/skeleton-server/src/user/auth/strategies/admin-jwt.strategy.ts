import { CompanyService } from '@/company/company.service';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { AdminJwtPayload } from '../types';

@Injectable()
export class AdminJwtStrategy extends PassportStrategy(Strategy, 'admin-jwt') {
  constructor(private readonly companyService: CompanyService) {
    super({
      passReqToCallback: true,
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => {
          // console.log('Extracting admin JWT from request cookies');
          // // console.log(req);
          // console.log('Request URL:', req?.url);
          // console.log('Cookies:', req?.cookies);
          // console.log('Header:', req?.headers);
          // return req?.cookies?.adminAuthToken || null;
          return req.headers?.authorization?.replace('Bearer ', '') || null; // extract the JWT from the Authorization header
        } // extract the cookies from the request
      ]),
      ignoreExpiration: false, // if the cookie is expired, an exception will be thrown
      secretOrKey: process.env.ADMIN_JWT_SECRET // the JWT Secret that will be used to check the integrity and authenticity of the token
    });
  }

  async validate(request: Request, payload: AdminJwtPayload) {
    // console.log('Admin JWT payload:', payload);
    if (!payload || !payload.id || !payload.email || !payload.subdomain) {
      throw new UnauthorizedException('Invalid token payload');
    }

    const companyDataWithManagers =
      await this.companyService.getCompanyByIdWithManagers(payload.companyId);

    if (!companyDataWithManagers) {
      throw new UnauthorizedException('Company not found');
    }
    if (
      !companyDataWithManagers.managers.some(
        (manager) =>
          manager.email === payload.email && manager.id === payload.id
      )
    ) {
      throw new UnauthorizedException('User is not a company manager');
    }

    const tenantIdFromHeader = request.headers['x-tenant-id'] as string;

    if (
      tenantIdFromHeader !== payload.subdomain &&
      tenantIdFromHeader !== companyDataWithManagers.subdomain
    ) {
      throw new UnauthorizedException(
        'Tenant ID from header does not match the token payload'
      );
    }

    return payload; // any other validation on the payload if needed
  }
}
