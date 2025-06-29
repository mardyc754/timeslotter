import { UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { GoogleUser } from '@/schemas/auth';

export class SkeletonJwtStrategy extends PassportStrategy(
  Strategy,
  'skeleton-jwt'
) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => {
          return req?.cookies?.authToken || null;
        } // extract the cookies from the request
      ]),
      ignoreExpiration: false, // if the cookie is expired, an exception will be thrown
      secretOrKey: process.env.SKELETON_JWT_SECRET // the JWT Secret that will be used to check the integrity and authenticity of the token
    });
  }

  async validate(
    payload: Pick<GoogleUser, 'email' | 'firstName' | 'lastName'> & {
      role: string;
    } // the payload of the JWT token, which should contain the user's email, first name, last name, and role
  ) {
    if (!payload || !payload.role) {
      throw new UnauthorizedException('Invalid token payload');
    }
    return payload; // any other validation on the payload if needed
  }
}
