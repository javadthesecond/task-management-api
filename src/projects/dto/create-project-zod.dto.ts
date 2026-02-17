import { z } from 'zod';
import { StatusEnums } from '../../enums/enums';

export const createProjectZodDto = z.object({
  name: z.string(),
  status: z.nativeEnum(StatusEnums).default(StatusEnums.Disable),
});

export type CreateProjectZodDto = z.infer<typeof createProjectZodDto>;
