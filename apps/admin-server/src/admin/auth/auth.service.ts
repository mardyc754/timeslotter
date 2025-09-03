import { PrismaService } from '@/prisma/prisma.service';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { advanceDateByHours } from '@timeslotter/date-utils';
import { Company, Manager } from '@timeslotter/db-admin';
import {
  type ChangeUserData,
  GoogleUser,
  LoginData,
  RegistrationData
} from '@timeslotter/validation-schemas/forms/auth';
import * as bcrypt from 'bcryptjs';
import { CookieOptions, Request, Response } from 'express';
import { JwtPayload } from 'jsonwebtoken';

import { UserRole } from '@/common/constants';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prismaService: PrismaService
  ) {}

  private signToken(
    user: Manager & { company: Company },
    role: UserRole,
    res: Response
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userData } = user;
    const encodedUser = this.jwtService.sign({ ...userData, role });

    // set jwt token to cookies
    const expirationDate = advanceDateByHours(new Date(), 8).toDate();

    const cookieOptions: CookieOptions = {
      httpOnly: true,
      expires: expirationDate,
      sameSite: 'none',
      secure: true
    };

    res.cookie(
      'adminAuthToken',
      this.jwtService.sign({
        id: user.id,
        email: user.email,
        role,
        companyId: user.companyId,
        subdomain: user.company?.subdomain
      }),
      cookieOptions
    );

    return { encodedUser };
  }
  async signInWithGoogle(googleUser: GoogleUser, res: Response) {
    if (!googleUser) throw new BadRequestException('Unauthenticated');

    const { email, firstName, lastName } = googleUser;

    let role: UserRole | null = null;

    const user = await this.prismaService.manager.findUnique({
      where: { email }
    });

    // TODO: uncomment when createOAuthClient is implemented
    if (!user) {
      // user = await this.managerService.createOAuthClient({
      //   email,
      //   firstName,
      //   lastName
      // });
    }

    role = UserRole.ADMIN;

    return this.signToken(user as Manager & { company: Company }, role, res);
  }

  async localSignIn(data: LoginData, res: Response) {
    const { email, password } = data;
    const role = UserRole.ADMIN;

    const user = await this.prismaService.manager.findUnique({
      where: { email },
      include: {
        company: true
      }
    });

    if (!user || !user.password) {
      throw new BadRequestException({
        message: 'Wrong email or password',
        affectedField: 'email'
      });
    }

    const passwordsMatch = await bcrypt.compare(password, user.password);

    if (!passwordsMatch) {
      throw new BadRequestException({
        message: 'Wrong email or password',
        affectedField: 'password'
      });
    }

    this.signToken(user as Manager & { company: Company }, role, res);

    return {
      message: 'Logged in successfully',
      isAuthenticated: true,
      role,
      userId: user.id,
      email: user.email
    };
  }

  async localSignUp(data: RegistrationData) {
    const { email, password, firstName, lastName } = data;
    const userExists = Boolean(
      await this.prismaService.manager.findUnique({
        where: { email }
      })
    );

    if (userExists) {
      throw new ConflictException({
        message: 'User with given email already exists',
        affectedField: 'email'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);
    // const user = await this.clientService.createClient({
    //   email,
    //   password: hashedPassword
    // });

    const user = await this.prismaService.manager.create({
      data: {
        email,
        firstName,
        lastName,
        password: hashedPassword
      }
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
    res.clearCookie('adminAuthToken');
    return { message: 'Logged out successfully', isAuthenticated: false };
  }

  async getCurrentUser(req: Request) {
    const decoded = this.jwtService.decode(
      req.cookies.adminAuthToken
    ) as JwtPayload;

    const { id: userId, role } = decoded;

    const user = await this.prismaService.manager.findUnique({
      where: { id: userId },
      include: {
        company: {
          omit: {
            databaseConfigId: true
          },
          include: {
            bookingRules: true,
            companyAddress: true,
            ...(req.query.includeThemePalette && { themePalette: true })
          }
        }
      }
    });

    if (!user) {
      throw new NotFoundException({
        message: `User with id=${userId} and role=${role} does not exist`
      });
    }

    const { id, email, firstName, lastName, phone, company } = user;

    return {
      id,
      email,
      firstName,
      lastName,
      phone,
      role,
      // company: {
      //   id: company?.id || 0,
      //   name: company?.name || '',
      //   phone: company?.phone || '',
      //   email: company?.email || '',
      //   homepageMainTitle: company?.homepageMainTitle || '',
      //   homepageSubTitle: company?.homepageSubTitle || '',
      //   bookingRules: company?.bookingRules || null
      // }
      company
    };
  }

  async changeCurrentUserData(req: Request, data: ChangeUserData) {
    const decoded = this.jwtService.decode(
      req.cookies.adminAuthToken
    ) as JwtPayload;

    const { id, role } = decoded;

    const { firstName, lastName, phone } = data;

    const user = await this.prismaService.manager.update({
      where: { id },
      data: {
        firstName,
        lastName,
        phone
      },
      include: {
        company: {
          omit: {
            databaseConfigId: true
          },
          include: {
            bookingRules: true,
            companyAddress: true
          }
        }
      }
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userData } = user;

    return {
      ...userData,
      role
    };
  }
}
