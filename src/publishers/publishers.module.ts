import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Publisher } from './entities/publishers-entity.js';
import { PublishersService } from './publishers.service.js';
import { PublishersController } from './publishers.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([Publisher])],
    controllers: [PublishersController],
    providers: [PublishersService],
})
export class PublishersModule {}