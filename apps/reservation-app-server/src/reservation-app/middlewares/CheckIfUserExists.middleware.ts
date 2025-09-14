import { AuthService } from '@/reservation-app/user/auth/auth.service';
import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class CheckIfUserExistsMiddleware implements NestMiddleware {
  constructor(private readonly authService: AuthService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const { email } = req.body;

    const userExists = await this.authService.checkIfUserExists(email);

    if (userExists) {
      return res.status(409).send({
        message: 'User with given email already exists',
        affectedField: 'email'
      });
    }

    return next();
  }
}
