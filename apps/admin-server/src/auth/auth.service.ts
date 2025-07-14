import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Company, Manager } from '@prisma/admin-client';
import { advanceDateByHours } from '@timeslotter/date-utils';
import * as bcrypt from 'bcryptjs';
import { CookieOptions, Request, Response } from 'express';
import { JwtPayload } from 'jsonwebtoken';

import { UserRole } from '@/common/constants';
import { PrismaService } from '@/common/prisma.service';

import { GoogleUser, LoginData, RegisterData } from '@/schemas/auth';
import { UserUpdateData } from '@/schemas/common';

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

    const isProd = process.env.NODE_ENV === 'production';

    const cookieOptions: CookieOptions = {
      httpOnly: true,
      expires: expirationDate,
      sameSite: isProd ? 'none' : 'lax',
      secure: isProd // set to true in production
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
    // if (!user) {
    //   user = await this.managerService.createOAuthClient({
    //     email,
    //     firstName,
    //     lastName
    //   });
    // }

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

  async localSignUp(data: RegisterData) {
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
          include: {
            bookingRules: true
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

  async changeCurrentUserData(req: Request, data: UserUpdateData) {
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
