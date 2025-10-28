import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put, Res, StreamableFile,
} from '@nestjs/common';
import {ExampleEntity} from "./example.entity";
import {ExampleService} from "./example.service";
import { createReadStream, readdirSync } from 'fs';

@Controller('example')
export class ExampleController {
    constructor(private readonly service: ExampleService) {}

    @Get()
    getAll(): Promise<ExampleEntity[]> {
        return this.service.findAll();
    }

    @Post()
    async create(@Body() playlist: ExampleEntity): Promise<void> {
        await this.service.save(playlist);
    }

    @Put(':id')
    update(
        @Param('id') id: number,
        @Body() playlist: Partial<ExampleEntity>,
    ): Promise<void> {
        return this.service.update(id, playlist);
    }

    @Delete(':id')
    remove(@Param('id') id: number): Promise<void> {
        return this.service.remove(id);
    }

    @Get(':id/thumbnail')
    async getFile(
        @Param('id') id: string,
    ): Promise<StreamableFile> {
        const readStream = createReadStream(this.getPath('/media/raiper34/D2000/Flashpoint/Data/Images/Logos', id, id));
        return new StreamableFile(readStream);
    }

    getPath(path: string, id: string, remainingString: string): string {
        const files = readdirSync(path);
        const image = files.find(item => item.includes(id));
        return image ? `${path}/${image}` : this.getPath(`${path}/${remainingString.substring(0, 2)}`, id, remainingString.substring(2));
    }
}