import { z } from 'zod';
import { StatusEnums } from '../../enums/enums';

export const updateProjectZodDto = z.object({
  name: z.string().optional(),
  status: z.nativeEnum(StatusEnums).optional(),
});

export type UpdateProjectZodDto = z.infer<typeof updateProjectZodDto>;
