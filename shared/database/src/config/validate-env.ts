import * as dotenv from 'dotenv';
import * as Joi from 'joi';
import * as path from 'path';

export function validateDatabaseEnv(): void {
  // Load .env from the monorepo root
  dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

  const { error } = databaseValidationSchema.validate(process.env, {
    allowUnknown: true, // ignore non-DB env vars
    abortEarly: false, // report all missing vars at once
  });

  if (error) {
    const missing = error.details.map((d) => d.message).join('\n');
    console.error('❌ Database environment validation failed:\n' + missing);
    process.exit(1);
  }
}

export const databaseValidationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').required(),
  DB_PORT: Joi.number().default(5432),
  DB_HOST: Joi.string().required(),
  DB_USER: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),
});
