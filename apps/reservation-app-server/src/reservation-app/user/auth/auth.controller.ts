import { GoogleOAuthGuard } from '@/reservation-app/guards/google.guard';
import { ReservationAppJwtGuard } from '@/reservation-app/guards/reservation-app-jwt.guard';
import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Req,
  Res,
  UseGuards,
  UsePipes
} from '@nestjs/common';
import {
  type ChangeUserData,
  type GoogleUser,
  type LoginData,
  type ReservationAppRegistrationData,
  changeUserDataSchema,
  googleUserSchema,
  loginDataValidator,
  reservationAppRegistrationSchema
} from '@timeslotter/validation-schemas/forms/auth';
import type { Request, Response } from 'express';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { AuthService } from './auth.service';

@Controller('reservation-app/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @UsePipes(new ZodValidationPipe(reservationAppRegistrationSchema))
  async register(@Body() body: ReservationAppRegistrationData) {
    return await this.authService.localSignUp(body);
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(loginDataValidator))
  async login(@Body() body: LoginData, @Res() res: Response) {
    const result = await this.authService.localSignIn(body, res);
    return res.status(200).send(result);
  }

  @Get('login/google')
  async googleLogin() {
    return {
      redirectUri: `${process.env.RESERVATION_APP_BACKEND_BASE_URL}/auth/google`
    };
  }

  @UseGuards(GoogleOAuthGuard)
  @Get('google')
  async googleAuth() {}

  @UseGuards(GoogleOAuthGuard)
  @UsePipes(new ZodValidationPipe(googleUserSchema))
  @Get('google-signin')
  async googleSignIn(@Req() req: Request, @Res() res: Response) {
    await this.authService.signInWithGoogle(req.user as GoogleUser, res);

    return res.redirect(
      `${process.env.GOOGLE_REDIRECT_URL_CLIENT_REACT}/s/${req.query.state}`
    );
  }

  @Post('logout')
  logout(@Res() res: Response) {
    const result = this.authService.logout(res);
    res.status(200).send(result);
  }

  @Get('user')
  async getCurrentUser(@Req() req: Request) {
    try {
      const currentUser = await this.authService.getCurrentUser(req);
      return currentUser;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      return {};
    }
  }

  @Put('user')
  @UseGuards(ReservationAppJwtGuard)
  @UsePipes(new ZodValidationPipe(changeUserDataSchema))
  async changeCurrentUserData(
    @Req() req: Request,
    @Body() body: ChangeUserData
  ) {
    try {
      const changedUserData = await this.authService.changeCurrentUserData(
        req,
        body
      );
      return changedUserData;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      return {};
    }
  }
}
