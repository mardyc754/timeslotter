import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { JWT_SECRET, UserRole } from '@/common/constants';

type AuthorizationData = { acceptableRoles: UserRole[] };

export function checkAuthorization(
  req: Request,
  res: Response,
  next: NextFunction,
  data?: AuthorizationData
) {
  if (!req.cookies.authToken) {
    return res.status(401).send({ message: 'Credentials were not provided' });
  }

  try {
    const decoded = jwt.verify(
      req.cookies.authToken,
      JWT_SECRET
    ) as jwt.JwtPayload;

    if (data?.acceptableRoles && !data.acceptableRoles.includes(decoded.role)) {
      return res.status(403).send({
        message: 'Cannot access resource with given permissions'
      });
    }

    if (decoded) {
      return next();
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    res.status(401).send({ message: 'Invalid token' });
  }
}

export function checkIsEmployee(
  req: Request,
  res: Response,
  next: NextFunction
) {
  return checkAuthorization(req, res, next, {
    acceptableRoles: [UserRole.EMPLOYEE, UserRole.ADMIN]
  });
}

export function checkIsClient(req: Request, res: Response, next: NextFunction) {
  return checkAuthorization(req, res, next, {
    acceptableRoles: [UserRole.CLIENT]
  });
}

export function checkIsAdmin(req: Request, res: Response, next: NextFunction) {
  return checkAuthorization(req, res, next, {
    acceptableRoles: [UserRole.ADMIN]
  });
}
