import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { advanceDateByHours } from '@timeslotter/date-utils';
import { Client, Employee } from '@timeslotter/db-reservation-app';
import type {
  ChangeUserData,
  GoogleUser,
  LoginData,
  ReservationAppRegistrationData
} from '@timeslotter/validation-schemas/forms/auth';
import * as bcrypt from 'bcryptjs';
import { CookieOptions, Request, Response } from 'express';
import { JwtPayload } from 'jsonwebtoken';
import { omit } from 'lodash';

import { UserRole } from '@/common/constants';
import type { AggregatedByTenantIdRequest } from '@/common/types';

import { ClientService } from '../client/client.service';
import { EmployeeService } from '../employee/employee.service';

@Injectable()
export class AuthService {
  constructor(
    @Inject('RESERVATION_APP_JWT') private jwtService: JwtService,
    @Inject(REQUEST) private readonly req: AggregatedByTenantIdRequest,
    private clientService: ClientService,
    private employeeService: EmployeeService
  ) {}

  private signToken(user: Employee | Client, role: UserRole, res: Response) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userData } = user;
    const encodedUser = this.jwtService.sign({ ...userData, role });

    // set jwt token to cookies
    const expirationDateInMilliseconds = advanceDateByHours(
      new Date(),
      8
    ).toDate();

    const cookieOptions: CookieOptions = {
      httpOnly: true,
      // path: '/',
      path: `/s/${this.req.tenantId}`,
      sameSite: 'none',
      secure: true, // set to true in production
      expires: new Date(expirationDateInMilliseconds)
    };

    res.cookie(
      'authToken',
      this.jwtService.sign({
        userId: user.id,
        email: user.email,
        role
      }),
      cookieOptions
    );

    return { encodedUser };
  }
  async signInWithGoogle(googleUser: GoogleUser, res: Response) {
    if (!googleUser) throw new BadRequestException('Unauthenticated');

    const { email, firstName, lastName } = googleUser;

    let role: UserRole | null = null;

    let user: Employee | Client | null = null;
    // let user: Employee | Client | null =
    //   await this.employeeService.getEmployeeByEmail(email);

    user = await this.clientService.getClientByEmail(email);

    if (!user) {
      user = await this.clientService.createOAuthClient({
        email,
        firstName,
        lastName
      });
    }

    role = UserRole.CLIENT; // only clients can sign in with google

    return this.signToken(user, role, res);
  }

  async localSignIn(data: LoginData, res: Response) {
    const { email, password } = data;
    let role: UserRole | null = null;

    let user: Employee | Client | null =
      await this.employeeService.getEmployeeByEmail(email);

    if (!user) {
      user = await this.clientService.getClientByEmail(email);
    } else {
      role = UserRole.EMPLOYEE;
    }

    if (!user || !user.password) {
      throw new BadRequestException({
        message: 'Wrong email or password',
        affectedField: 'email'
      });
    } else if (!role) {
      role = UserRole.CLIENT;
    }

    const passwordsMatch = await bcrypt.compare(password, user.password);

    if (!passwordsMatch) {
      throw new BadRequestException({
        message: 'Wrong email or password',
        affectedField: 'password'
      });
    }

    this.signToken(user, role, res);

    return {
      message: 'Logged in successfully',
      isAuthenticated: true,
      role,
      userId: user.id,
      email: user.email
    };
  }

  async localSignUp(data: ReservationAppRegistrationData) {
    const { email, password } = data;
    const userExists = Boolean(
      await this.employeeService.getEmployeeByEmail(email)
    );

    if (userExists) {
      throw new ConflictException({
        message: 'User with given email already exists',
        affectedField: 'email'
      });
    }

    const client = await this.clientService.getClientByEmail(email);

    if (client && client.password) {
      throw new ConflictException({
        message: 'User with given email already exists',
        affectedField: 'email'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);
    const user = await this.clientService.createClient({
      email,
      password: hashedPassword
    });

    if (user) {
      return {
        id: user.id,
        email: user.email,
        message: 'User created succesfully'
      };
    } else {
      throw new BadRequestException({
        message: 'Error when creating new user'
      });
    }
  }

  logout(res: Response) {
    res.clearCookie('authToken', { path: `/s/${this.req.tenantId}` });
    return { message: 'Logged out successfully', isAuthenticated: false };
  }

  async getCurrentUser(req: Request) {
    const decoded = this.jwtService.decode(req.cookies.authToken) as JwtPayload;

    const { userId, role } = decoded;
    let user: Client | Omit<Employee, 'password'> | null = null;

    if (role === UserRole.CLIENT) {
      user = await this.clientService.getClientById(userId);
    } else if (role === UserRole.EMPLOYEE) {
      user = await this.employeeService.getEmployeeById(userId);
    }

    if (!user) {
      throw new NotFoundException({
        message: `User with id=${userId} and role=${role} does not exist`
      });
    }

    return {
      ...omit(user, ['password', 'username']),
      role
    };
  }

  async changeCurrentUserData(req: Request, data: ChangeUserData) {
    const decoded = this.jwtService.decode(req.cookies.authToken) as JwtPayload;

    const { userId, role } = decoded;

    const { firstName, lastName, phone } = data;

    let user: Omit<Client, 'password'> | Omit<Employee, 'password'> | null =
      null;

    if (role === UserRole.CLIENT) {
      user = await this.clientService.changeClientData(userId, {
        firstName,
        lastName,
        phone
      });
    } else if (role === UserRole.EMPLOYEE) {
      user = await this.employeeService.changeEmployeeData(userId, {
        firstName,
        lastName,
        phone
      });
    }

    if (!user) {
      throw new NotFoundException({
        message: `User with id=${userId} and role=${role} does not exist`
      });
    }

    return {
      ...omit(user, ['password', 'username']),
      role
    };
  }

  async checkIfUserExists(email: string) {
    const userExists =
      Boolean(await this.clientService.getClientByEmail(email)) ||
      Boolean(await this.employeeService.getEmployeeByEmail(email));

    return userExists;
  }
}
