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
import type { Request, Response } from 'express';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  LoginData,
  RegisterData,
  googleUserSchema,
  loginSchema,
  registerSchema
} from '@/schemas/auth';
import { GoogleUser } from '@/schemas/auth';
import { UserUpdateData, userUpdateDataSchema } from '@/schemas/common';

import { AuthService } from './auth.service';
import { GoogleOAuthGuard } from './guards/google.guard';
import { SkeletonJwtGuard } from './guards/skeleton-jwt.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @UsePipes(new ZodValidationPipe(registerSchema))
  async register(@Body() body: RegisterData) {
    return await this.authService.localSignUp(body);
  }

  @Post('login')
  @UsePipes(new ZodValidationPipe(loginSchema))
  async login(@Body() body: LoginData, @Res() res: Response) {
    const result = await this.authService.localSignIn(body, res);
    return res.status(200).send(result);
  }

  @UseGuards(GoogleOAuthGuard)
  @Get('google')
  async googleAuth() {}

  @UseGuards(GoogleOAuthGuard)
  @UsePipes(new ZodValidationPipe(googleUserSchema))
  @Get('google-signin')
  async googleSignIn(@Req() req: Request, @Res() res: Response) {
    const { encodedUser } = await this.authService.signInWithGoogle(
      req.user as GoogleUser,
      res
    );
    return res.redirect(
      `${process.env.GOOGLE_REDIRECT_URL_CLIENT_REACT}?jwtUser=${encodedUser}`
    );
  }

  @Post('logout')
  logout(@Res() res: Response) {
    const result = this.authService.logout(res);
    res.status(200).send(result);
  }

  @Get('user')
  @UseGuards(SkeletonJwtGuard)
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
  @UseGuards(SkeletonJwtGuard)
  @UsePipes(new ZodValidationPipe(userUpdateDataSchema))
  async changeCurrentUserData(
    @Req() req: Request,
    @Body() body: UserUpdateData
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

  // @UseGuards(JwtGuard)
  // @Get('protected-route') // protected route
  // async protectedAuthRoute() {
  //   return 'I am protected';
  // }
}
