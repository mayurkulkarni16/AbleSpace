import { Body, Controller, Get, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ActivityService } from './activity.service';
import { CreateActivityDto } from './dto/create-activity.dto';

@ApiTags('activity')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks/:taskId/activity')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  findAllForTask(@Param('taskId', ParseUUIDPipe) taskId: string) {
    return this.activityService.findAllForTask(taskId);
  }

  @Post()
  create(@Param('taskId', ParseUUIDPipe) taskId: string, @Body() dto: CreateActivityDto) {
    return this.activityService.create(taskId, dto);
  }
}
