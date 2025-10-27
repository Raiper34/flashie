import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {ExampleEntity} from "./example.entity";
import { ConfigModule } from '@nestjs/config';
import {ExampleService} from "./example.service";
import {ExampleController} from "./example.controller";
// import {BullModule} from "@nestjs/bullmq";

@Module({
    imports: [
        TypeOrmModule.forFeature([ExampleEntity]),
        // BullModule.registerQueue(
        //     { name: 'example-processor' },
        // ),
        ConfigModule,
    ],
    providers: [ExampleService],
    controllers: [ExampleController],
    exports: [ExampleService],
})
export class ExampleModule {}
