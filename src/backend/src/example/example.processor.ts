import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import {ExampleService} from "./example.service";

@Processor('example-processor')
export class TrackDownloadProcessor extends WorkerHost {
    constructor(private readonly exampleService: ExampleService) {
        super();
    }

    async process(job: Job<ExampleService, void>): Promise<void> {
        // todo do something in example service with example.data
    }
}