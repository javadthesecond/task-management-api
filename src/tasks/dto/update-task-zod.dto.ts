import { z } from 'zod';
import { TaskEnums } from '../../enums/enums';

export const updateTaskZodDto = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  status: z.nativeEnum(TaskEnums).optional(),
});

export type UpdateTaskZodDto = z.infer<typeof updateTaskZodDto>;
