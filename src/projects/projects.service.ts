import { Injectable } from '@nestjs/common';
import { CreateProjectZodDto } from './dto/create-project-zod.dto';
import { UpdateProjectZodDto } from './dto/update-project-zod.dto';

@Injectable()
export class ProjectsService {
  create(createProjectDto: CreateProjectZodDto) {
    return 'This action adds a new project';
  }

  findAll() {
    return `This action returns all projects`;
  }

  findOne(id: number) {
    return `This action returns a #${id} project`;
  }

  update(id: number, updateProjectDto: UpdateProjectZodDto) {
    return `This action updates a #${id} project`;
  }

  remove(id: number) {
    return `This action removes a #${id} project`;
  }
}
