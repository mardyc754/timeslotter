import { PassportStrategy } from '@nestjs/passport';
import { Manager } from '@timeslotter/db-admin';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { JwtPayload } from '../../types';

export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => req?.cookies?.adminAuthToken || null // extract the cookies from the request
      ]),
      ignoreExpiration: false, // if the cookie is expired, an exception will be thrown
      secretOrKey: process.env.ADMIN_JWT_SECRET // the JWT Secret that will be used to check the integrity and authenticity of the token
    });
  }

  async validate(payload: Pick<Manager, 'id' | 'email' | 'companyId'>) {
    return {
      id: payload.id,
      email: payload.email,
      companyId: payload.companyId
    } satisfies JwtPayload;
  }
}
