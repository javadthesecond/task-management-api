import { SchemaFactory, Schema, Prop } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { StatusEnums } from '../enums/enums';

export type ProjectDocument = HydratedDocument<Project>;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true })
  name: string;
  @Prop({
    type: String,
    enum: Object.values(StatusEnums),
    default: StatusEnums.disable,
  })
  status: StatusEnums;
}

export const projectSchema = SchemaFactory.createForClass(Project);
