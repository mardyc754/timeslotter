import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ContextIdFactory, ModuleRef } from '@nestjs/core';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { AuthService } from '../auth.service';
import { ReservationAppJwtPayload } from '../types';

@Injectable()
export class ReservationAppJwtStrategy extends PassportStrategy(
  Strategy,
  'reservation-app-jwt'
) {
  constructor(private moduleRef: ModuleRef) {
    super({
      passReqToCallback: true,
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => {
          return req?.cookies?.authToken || null;
        } // extract the cookies from the request
      ]),
      ignoreExpiration: false, // if the cookie is expired, an exception will be thrown
      secretOrKey: process.env.RESERVATION_APP_JWT_SECRET // the JWT Secret that will be used to check the integrity and authenticity of the token
    });
  }

  async validate(request: Request, payload: ReservationAppJwtPayload) {
    if (!payload || !payload.role || !payload.email || !payload.userId) {
      throw new UnauthorizedException('Invalid token payload');
    }

    const contextId = ContextIdFactory.getByRequest(request);

    const authService = await this.moduleRef.resolve(AuthService, contextId);
    const userExists = await authService.checkIfUserExists(payload.email);

    if (!userExists) {
      throw new UnauthorizedException(
        'User with the provided email does not exist'
      );
    }

    return payload;
  }
}
