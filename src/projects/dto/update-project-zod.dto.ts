import { PartialType } from '@nestjs/mapped-types';
import { CreateProjectZodDto } from './create-project-zod.dto';

export class UpdateProjectZodDto extends PartialType(CreateProjectZodDto) {}
