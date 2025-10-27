import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
} from '@nestjs/common';
import {ExampleEntity} from "./example.entity";
import {ExampleService} from "./example.service";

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
}