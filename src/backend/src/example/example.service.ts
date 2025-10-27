import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Interval } from '@nestjs/schedule';
import {ExampleEntity} from "./example.entity";

enum WsOperation {
    New = 'new',
    Update = 'update',
    Delete = 'delete',
}

@WebSocketGateway()
@Injectable()
export class ExampleService {
    @WebSocketServer() io: Server;
    private readonly logger = new Logger(ExampleService.name);

    constructor(
        @InjectRepository(ExampleEntity)
        private repository: Repository<ExampleEntity>,
    ) {}

    findAll(
        where?: Partial<ExampleEntity>,
    ): Promise<ExampleEntity[]> {
        return this.repository.find({ where });
    }

    findOne(id: number): Promise<ExampleEntity | null> {
        return this.repository.findOneBy({ id });
    }

    async remove(id: number): Promise<void> {
        await this.repository.delete(id);
        this.io.emit(WsOperation.Delete, { id });
    }

    async save(playlist: ExampleEntity): Promise<ExampleEntity> {
        const savedExample = await this.repository.save(playlist);
        this.io.emit(WsOperation.New, savedExample);
        return savedExample;
    }

    async update(id: number, example: Partial<ExampleEntity>): Promise<void> {
        await this.repository.update(id, example);
        const dbExample = await this.findOne(id);
        this.io.emit(WsOperation.Update, dbExample);
    }

    @Interval(3_600_000)
    async checkActive(): Promise<void> {
        this.logger.log('checkActive');
    }
}