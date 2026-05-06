import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { CreateProjectZodDto } from './dto/create-project-zod.dto';
import { UpdateProjectZodDto } from './dto/update-project-zod.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { Model, QueryFilter } from 'mongoose';
import { StatusEnums } from '../enums/enums';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name)
    private readonly projectModel: Model<ProjectDocument>,
  ) {}

  async create(createProjectZodDto: CreateProjectZodDto) {
    try {
      const newProject = new this.projectModel(createProjectZodDto);
      return await newProject.save();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new BadRequestException('خطا در ایجاد پروژه');
    }
  }

  async findAll(status?: StatusEnums, limit: number = 10, page: number = 1) {
    const filter: QueryFilter<ProjectDocument> = {};

    if (status) filter.status = status;

    const skip: number = (page - 1) * limit;

    const [items, total] = await Promise.all([
      this.projectModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.projectModel.countDocuments(filter).exec(),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / total),
        hashNextPage: page * limit < total,
        hashPrevPage: page > 1,
      },
    };
  }

  async findOne(id: string) {
    const project = await this.projectModel.findById(id).populate('task');
    if (!project)
      throw new NotFoundException(` پیدا نشد${id}پروژه با این ایدی`);
    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectZodDto) {
    const exist = await this.projectModel
      .findByIdAndUpdate(id, updateProjectDto, {
        returnDocument: 'after',
      })
      .exec();
    if (!exist) throw new NotFoundException(` پیدا نشد${id}پروژه با این ایدی`);

    return exist;
  }

  async remove(id: string) {
    const exist = await this.projectModel.findByIdAndDelete(id).exec();
    if (!exist) throw new NotFoundException(` پیدا نشد${id}پروژه با این ایدی`);
    console.log(`پروژه با ایدی ID=>{ ${id} } || اسم=>{ ${exist.name} }حذف شد`);
  }
}
