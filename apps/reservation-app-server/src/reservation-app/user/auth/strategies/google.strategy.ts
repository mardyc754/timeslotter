import {
  Injectable,
  InternalServerErrorException,
  Logger
} from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { GoogleUser } from '@timeslotter/validation-schemas/forms/auth';
import { Profile, Strategy, VerifyCallback } from 'passport-google-oauth20';

import type { AggregatedByTenantIdRequest } from '@/common/types';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor() {
    super({
      passReqToCallback: true,
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_REDIRECT_URL,
      scope: ['email', 'profile']
    });
  }

  async validate(
    request: AggregatedByTenantIdRequest,
    accessToken: string,
    refreshToken: string,
    profile: Required<Profile>,
    done: VerifyCallback
  ) {
    const tenantId = request.tenantId as string;

    try {
      const { name, emails, photos } = profile;
      const user: GoogleUser & { tenantId: string } = {
        tenantId,
        email: emails[0]!.value,
        firstName: name.givenName,
        lastName: name.familyName,
        picture: photos[0]!.value,
        accessToken,
        refreshToken
      };

      done(null, user);
    } catch (error) {
      Logger.error(error);
      const internalError = new InternalServerErrorException();
      done(internalError);
      throw internalError;
    }
  }
}
