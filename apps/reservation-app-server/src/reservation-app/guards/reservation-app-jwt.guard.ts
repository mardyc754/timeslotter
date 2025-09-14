import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class ReservationAppJwtGuard extends AuthGuard('reservation-app-jwt') {}
