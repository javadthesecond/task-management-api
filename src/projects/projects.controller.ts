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
import { ProjectsService } from './projects.service';
import { createProjectZodDto } from './dto/create-project-zod.dto';
import type { CreateProjectZodDto } from './dto/create-project-zod.dto';
import { updateProjectZodDto } from './dto/update-project-zod.dto';
import type { UpdateProjectZodDto } from './dto/update-project-zod.dto';
import { StatusEnums } from '../enums/enums';
import type { Response } from 'express';
import { ZodValidationPipe } from 'nestjs-zod';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @UsePipes(new ZodValidationPipe(createProjectZodDto))
  @Post()
  async create(
    @Res() res: Response,
    @Body() createProjectDto: CreateProjectZodDto,
  ) {
    const project = await this.projectsService.create(createProjectDto);
    return res.status(HttpStatus.CREATED).json({
      statusCode: HttpStatus.CREATED,
      data: project,
      message: 'پروژه جدید ساخته شد',
    });
  }

  @Get()
  async findAll(
    @Res() res: Response,
    @Query('status') status?: StatusEnums,
    @Query('limit') limit: number = 10,
    @Query('page') page: number = 1,
  ) {
    const project = await this.projectsService.findAll(
      status,
      Number(limit),
      Number(page),
    );
    return res.status(HttpStatus.OK).json({
      statusCode: HttpStatus.OK,
      data: project,
      message: 'لیست پروژه ها با موفقیت ارسال شد',
    });
  }

  @Get(':id')
  async findOne(@Res() res: Response, @Param('id') id: string) {
    const project = await this.projectsService.findOne(id);
    return res.status(HttpStatus.OK).json({
      statusCode: HttpStatus.OK,
      data: project,
      message: 'پروژه ارسال شد',
    });
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateProjectZodDto))
    updateProjectDto: UpdateProjectZodDto,
  ) {
    const project = await this.projectsService.update(id, updateProjectDto);
    return {
      statusCode: HttpStatus.OK,
      data: project,
      message: 'پروژه بروز رسانی شد',
    };
  }

  @Delete(':id')
  async remove(@Res() res: Response, @Param('id') id: string) {
    const project = await this.projectsService.remove(id);
    return res.status(HttpStatus.OK).json({
      statusCode: HttpStatus.OK,
      data: project,
      message: 'پروژه با موفقیت حذف شد',
    });
  }
}
