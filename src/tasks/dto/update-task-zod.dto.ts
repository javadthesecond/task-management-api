import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskZodDto } from './create-task-zod.dto';

export class UpdateTaskZodDto extends PartialType(CreateTaskZodDto) {}
