import { Module } from '@nestjs/common';
import { EducationLevelsService } from './education-levels.service';
import { EducationLevelsController } from './education-levels.controller';

@Module({
  controllers: [EducationLevelsController],
  providers: [EducationLevelsService],
})
export class EducationLevelsModule {}
