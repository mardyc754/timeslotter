import {
  ArgumentMetadata,
  BadRequestException,
  Logger,
  PipeTransform
} from '@nestjs/common';
import { ZodError, ZodSchema } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  private logger = new Logger(ZodValidationPipe.name);
  constructor(private schema: ZodSchema) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      if (error instanceof ZodError) {
        this.logger.error('Validation failed', error.errors);

        throw new BadRequestException(error.errors, {
          description: 'Validation failed',
          cause: error.issues
        });
      }
    }
  }
}
