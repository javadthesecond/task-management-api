import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { TaskEnums } from '../../enums/enums';

export type TaskDocument = HydratedDocument<Task>;

@Schema()
export class Task {
  @Prop({ required: true })
  title: string;
  @Prop()
  description: string;
  @Prop({
    type: String,
    enum: Object.values(TaskEnums),
    default: TaskEnums.Set,
    required: true,
  })
  status: TaskEnums;
  @Prop({ type: Types.ObjectId, ref: 'Project', required: true })
  projectId: Types.ObjectId;
}

export const taskSchema = SchemaFactory.createForClass(Task);
