import { z } from 'zod';
import { TaskEnums } from '../../enums/enums';

export const createTaskZodDto = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.nativeEnum(TaskEnums).default(TaskEnums.Set),
  projectId: z.string(),
});

export type CreateTaskZodDto = z.infer<typeof createTaskZodDto>;
