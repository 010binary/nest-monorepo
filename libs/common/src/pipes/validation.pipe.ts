
import { ValidationPipe, ValidationPipeOptions } from '@nestjs/common';

export const VALIDATION_PIPE_OPTIONS: ValidationPipeOptions = {
    whitelist: true,             // strip unknown properties
    forbidNonWhitelisted: true,  // throw on unknown properties
    transform: true,             // auto-transform to DTO class instances
    transformOptions: {
        enableImplicitConversion: true, // convert primitives (e.g. string "1" → number)
    },
    stopAtFirstError: false,     // collect all errors, not just the first
};

export const createValidationPipe = (): ValidationPipe =>
    new ValidationPipe(VALIDATION_PIPE_OPTIONS);