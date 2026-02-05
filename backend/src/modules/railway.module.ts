import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RailwayLine } from '../entities/railway-line.entity';
import { RailwayService } from '../services/railway.service';
import { RailwayController } from '../controllers/railway.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RailwayLine])],
  controllers: [RailwayController],
  providers: [RailwayService],
  exports: [RailwayService]
})
export class RailwayModule {}
