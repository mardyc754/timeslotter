import { UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { AdminJwtPayload } from '../types';

export class AdminJwtStrategy extends PassportStrategy(Strategy, 'admin-jwt') {
  constructor() {
    super({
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

  async validate(payload: AdminJwtPayload) {
    // console.log('Admin JWT payload:', payload);
    if (!payload || !payload.id || !payload.email) {
      throw new UnauthorizedException('Invalid token payload');
    }
    return payload; // any other validation on the payload if needed
  }
}
