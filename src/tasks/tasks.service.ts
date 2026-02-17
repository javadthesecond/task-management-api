import { Injectable } from '@nestjs/common';
import { CreateTaskZodDto } from './dto/create-task-zod.dto';
import { UpdateTaskZodDto } from './dto/update-task-zod.dto';

@Injectable()
export class TasksService {
  create(createTaskDto: CreateTaskZodDto) {
    return 'This action adds a new task';
  }

  findAll() {
    return `This action returns all tasks`;
  }

  findOne(id: number) {
    return `This action returns a #${id} task`;
  }

  update(id: number, updateTaskDto: UpdateTaskZodDto) {
    return `This action updates a #${id} task`;
  }

  remove(id: number) {
    return `This action removes a #${id} task`;
  }
}
