// libs/common/src/filters/validation-exception.filter.ts
import {
    ArgumentsHost,
    BadRequestException,
    Catch,
    ExceptionFilter,
    HttpException,
} from '@nestjs/common';
import { Response } from 'express';

interface ValidationError {
    field: string;
    errors: string[];
}

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
    catch(exception: BadRequestException, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const status = exception.getStatus();
        const exceptionResponse = exception.getResponse() as {
            message: string | string[];
        };

        // class-validator sends message as an array
        const isValidationError = Array.isArray(exceptionResponse.message);

        response.status(status).json({
            statusCode: status,
            timestamp: new Date().toISOString(),
            errors: isValidationError
                ? this.formatErrors(exceptionResponse.message as string[])
                : [{ field: 'general', errors: [exceptionResponse.message] }],
        });
    }

    private formatErrors(messages: string[]): ValidationError[] {
        // Groups messages by field name (class-validator format: "field: message")
        const errorMap = new Map<string, string[]>();

        messages.forEach((msg) => {
            const [field, ...rest] = msg.split(' ');
            const key = rest.length ? field : 'general';
            const value = rest.length ? rest.join(' ') : msg;
            errorMap.set(key, [...(errorMap.get(key) ?? []), value]);
        });

        return Array.from(errorMap.entries()).map(([field, errors]) => ({
            field,
            errors,
        }));
    }
}