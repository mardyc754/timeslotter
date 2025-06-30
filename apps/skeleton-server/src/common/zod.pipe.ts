import {
  ArgumentMetadata,
  BadRequestException,
  Logger,
  PipeTransform
} from '@nestjs/common';
import { ZodError, ZodSchema } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  private readonly logger = new Logger(ZodValidationPipe.name);
  constructor(private schema: ZodSchema) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      this.logger.error(error);
      throw new BadRequestException({
        message: (error as ZodError).message,
        cause: (error as ZodError).issues
      });
    }
  }
}
