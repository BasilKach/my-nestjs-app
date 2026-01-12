import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

@UseGuards(AuthGuard('jwt'))
@Post()
create(@Request() req, @Body() body) {
  return this.tasksService.create(body, req.user.userId);
}


  @Get('user/:userId')
  findAllByUser(
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.tasksService.findAllByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Request() req) {
    return this.tasksService.findAllByUser(req.user.userId);
  }
}
