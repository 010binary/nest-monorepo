// libs/database/src/database.module.ts
import { Module, DynamicModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { databaseValidationSchema } from './config/validate-env';

@Module({})
export class DatabaseModule {
  static forRoot(): DynamicModule {
    return {
      module: DatabaseModule,
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          validationSchema: databaseValidationSchema, // 👈 the Joi schema object
          validationOptions: {
            allowUnknown: true,
            abortEarly: false,
          },
        }),
        TypeOrmModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (config: ConfigService) => ({
            type: 'postgres' as const, // 👈 prevents type widening to string
            host: config.getOrThrow<string>('DB_HOST'),
            port: config.getOrThrow<number>('DB_PORT'),
            username: config.getOrThrow<string>('DB_USER'),
            password: config.getOrThrow<string>('DB_PASSWORD'),
            database: config.getOrThrow<string>('DB_NAME'),
            entities: [__dirname + '/entities/*.entity.{js,ts}'],
            migrations: [__dirname + '/migrations/*.{ts,js}'],
            synchronize: false,
            logging: config.get('NODE_ENV') === 'development',
            autoLoadEntities: true,
          }),
        }),
      ],
      exports: [TypeOrmModule],
    };
  }
}
