import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ProjectsService } from './projects.service';
import type { CreateProjectZodDto } from './dto/create-project-zod.dto';
import type { UpdateProjectZodDto } from './dto/update-project-zod.dto';
import { StatusEnums } from '../enums/enums';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post()
  create(@Body() createProjectDto: CreateProjectZodDto) {
    return this.projectsService.create(createProjectDto);
  }

  @Get()
  findAll(
    @Query('status') status?: StatusEnums,
    @Query('limit') limit: number = 10,
    @Query('page') page: number = 1,
  ) {
    return this.projectsService.findAll(status, Number(limit), Number(page));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateProjectZodDto,
  ) {
    return this.projectsService.update(id, updateProjectDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }
}
