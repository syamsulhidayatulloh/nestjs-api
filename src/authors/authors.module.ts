import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthorsController } from './authors.controller.js';
import { AuthorsService } from './authors.service.js';
import { Authors } from './entities/author-entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Authors])],
  controllers: [AuthorsController],
  providers: [AuthorsService]
})
export class AuthorsModule {}
