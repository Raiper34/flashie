import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import {ConfigModule, ConfigService} from "@nestjs/config";
import {ScheduleModule} from "@nestjs/schedule";
import {TypeOrmModule} from "@nestjs/typeorm";
import { EnvironmentEnum } from './environment.enum';
import {ServeStaticModule} from "@nestjs/serve-static";
import { resolve } from 'path';
//import {BullModule} from "@nestjs/bullmq";
import { ExampleModule } from './example/example.module';
import {ExampleEntity} from "./example/example.entity";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        type: 'sqlite',
        database: resolve(
            __dirname,
            configService.get<string>(EnvironmentEnum.DB_PATH)!,
        ),
        entities: [ExampleEntity],
        synchronize: false,
      }),
      inject: [ConfigService],
    }),
    ServeStaticModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => [
        {
          rootPath: resolve(
              __dirname,
              configService.get<string>(EnvironmentEnum.FE_PATH)!,
          ),
          exclude: ['/api/(.*)'],
        },
      ],
      inject: [ConfigService],
    }),
    // BullModule.forRootAsync({
    //   imports: [ConfigModule],
    //   useFactory: async (configService: ConfigService) => ({
    //     defaultJobOptions: {
    //       removeOnComplete: true,
    //     },
    //     connection: {
    //       host: configService.get<string>(EnvironmentEnum.REDIS_HOST),
    //       port: configService.get<number>(EnvironmentEnum.REDIS_PORT),
    //     },
    //   }),
    //   inject: [ConfigService],
    // }),
      ExampleModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
