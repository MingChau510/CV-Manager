import { Controller, Get, Param } from '@nestjs/common';
import { MockDataService } from '../data/mock-data.service';

@Controller('jobs')
export class MockJobsController {
  constructor(private readonly mockDataService: MockDataService) {}

  @Get()
  getAllJobs() {
    return this.mockDataService.getAll('Jobs');
  }

  @Get(':id')
  getJobById(@Param('id') id: string) {
    return this.mockDataService.getById('Jobs', id);
  }
}
