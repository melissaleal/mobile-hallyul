import { Module } from '@nestjs/common';
import { ParticipationController } from './participation.controller.js';
import { ParticipationService } from './participation.service.js';

@Module({
  controllers: [ParticipationController],
  providers: [ParticipationService],
  exports: [ParticipationService],
})
export class ParticipationModule {}