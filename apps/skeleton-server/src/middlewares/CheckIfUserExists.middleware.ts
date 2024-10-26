import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

import { ClientService } from '../user/client/client.service';
import { EmployeeService } from '../user/employee/employee.service';

@Injectable()
export class CheckIfUserExistsMiddleware implements NestMiddleware {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly clientService: ClientService
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const { email } = req.body;

    const userExists =
      Boolean(await this.clientService.getClientByEmail(email)) ||
      Boolean(await this.employeeService.getEmployeeByEmail(email));

    if (userExists) {
      return res.status(409).send({
        message: 'User with given email already exists',
        affectedField: 'email'
      });
    }

    return next();
  }
}
