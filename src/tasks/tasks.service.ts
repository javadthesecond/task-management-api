import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { Model, QueryFilter } from 'mongoose';
import { Project, ProjectDocument } from '../projects/schemas/project.schema';
import { TaskEnums } from '../enums/enums';
import type { CreateTaskZodDto } from './dto/create-task-zod.dto';
import type { UpdateTaskZodDto } from './dto/update-task-zod.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
    @InjectModel(Project.name)
    private readonly projectModel: Model<ProjectDocument>,
  ) {}

  async create(createTaskDto: CreateTaskZodDto) {
    const { projectId, ...taskData } = createTaskDto;

    const project = await this.projectModel.findById(projectId);
    if (!project) throw new NotFoundException('پراجکت موردنظر یافت نشد');

    const newTask = new this.taskModel(createTaskDto);
    if (!newTask) throw new BadRequestException('خطا در ایجاد تسک');

    project.task.push(newTask._id);
    await newTask.save();
    await project.save();
    return {
      data: taskData,
      allTasksInProject: project.task,
    };
  }

  async findAll(status?: TaskEnums, limit: number = 10, page: number = 1) {
    const filter: QueryFilter<TaskDocument> = {};

    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      this.taskModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.taskModel.countDocuments(filter).exec(),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hashNextPage: page * limit < total,
        hashPrevPage: page > 1,
      },
    };
  }

  async findOne(id: string) {
    const tasks = await this.taskModel.findById(id).populate('projectId');
    if (!tasks) throw new NotFoundException('تسک موردنظر یافت نشد');
    return {
      data: tasks,
      message: `پیدا شد ID => ${id} تسک با این `,
    };
  }

  async update(id: string, updateTaskDto: UpdateTaskZodDto) {
    const exist = await this.taskModel
      .findByIdAndUpdate(id, updateTaskDto, {
        returnDocument: 'after',
      })
      .exec();
    if (!exist) throw new NotFoundException(` پیدا نشد${id}تسک با این ایدی`);

    return {
      data: exist,
      message: `تسک با ایدی => ${id}  اپدیت شد`,
    };
  }

  async remove(id: string) {
    const exist = await this.taskModel.findByIdAndDelete(id).exec();
    if (!exist) throw new NotFoundException(` پیدا نشد${id}پروژه با این ایدی`);

    console.log(`تسک با ایدی ID=>{ ${id} } || اسم=>{ ${exist.title} }حذف شد`);
  }
}
