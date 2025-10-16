import { Module } from '@nestjs/common';
import { UserModule } from './modules/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import config from 'ormconfig';
import { MulterModule } from '@nestjs/platform-express';
import { JobsModule } from './jobs/jobs.module';
import { EducationLevelsModule } from './education-levels/education-levels.module';
import { CandidatesModule } from './candidates/candidates.module';


@Module({
  imports: [
    TypeOrmModule.forRoot(config),
    MulterModule.register({
      dest: './uploads', // Đường dẫn tới thư mục lưu trữ file tải lên
    }),
    UserModule,
    JobsModule,
    EducationLevelsModule,
    CandidatesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
