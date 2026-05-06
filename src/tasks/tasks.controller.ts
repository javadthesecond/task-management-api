import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UsePipes,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import type { CreateTaskZodDto } from './dto/create-task-zod.dto';
import { createTaskZodDto } from './dto/create-task-zod.dto';
import type { UpdateTaskZodDto } from './dto/update-task-zod.dto';
import { updateTaskZodDto } from './dto/update-task-zod.dto';
import { ZodValidationPipe } from 'nestjs-zod';
import type { Response } from 'express';
import { TaskEnums } from '../enums/enums';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @UsePipes(new ZodValidationPipe(createTaskZodDto))
  @Post()
  async create(@Body() createTask: CreateTaskZodDto, @Res() res: Response) {
    const newTask = await this.tasksService.create(createTask);
    return res.status(HttpStatus.CREATED).json({
      status: HttpStatus.CREATED,
      data: newTask,
      message: 'تسک جدید ساخته شد',
    });
  }

  @Get()
  async findAll(
    @Res() res: Response,
    @Query('status') status?: TaskEnums,
    @Query('limit') limit: number = 10,
    @Query('page') page: number = 1,
  ) {
    const tasks = await this.tasksService.findAll(status, limit, page);
    return res.status(HttpStatus.OK).json({
      status: HttpStatus.OK,
      data: tasks,
      message: 'تسک ها با موفقیت پیدا شد',
    });
  }

  @Get(':id')
  async findOne(@Res() res: Response, @Param('id') id: string) {
    const task = await this.tasksService.findOne(id);

    return res.status(HttpStatus.OK).json({
      status: HttpStatus.OK,
      data: task,
    });
  }

  @Patch(':id')
  async update(
    @Res() res: Response,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateTaskZodDto))
    updateTaskDto: UpdateTaskZodDto,
  ) {
    const task = await this.tasksService.update(id, updateTaskDto);
    return res.status(HttpStatus.OK).json({
      status: HttpStatus.OK,
      data: task,
    });
  }

  @Delete(':id')
  async remove(@Res() res: Response, @Param('id') id: string) {
    await this.tasksService.remove(id);
    return res.status(HttpStatus.OK).json({
      status: HttpStatus.OK,
      data: undefined,
    });
  }
}
