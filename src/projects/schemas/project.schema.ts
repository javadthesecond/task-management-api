import { SchemaFactory, Schema, Prop } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { StatusEnums } from '../../enums/enums';

export type ProjectDocument = HydratedDocument<Project>;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true })
  name: string;
  @Prop({
    type: String,
    enum: Object.values(StatusEnums),
    default: StatusEnums.Disable,
    required: true,
  })
  status: StatusEnums;
  @Prop({
    type: [{ type: Types.ObjectId, ref: 'Task' }],
    default: [],
  })
  task: Types.ObjectId[];
}

export const projectSchema = SchemaFactory.createForClass(Project);
