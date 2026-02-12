import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CatDocument = Cat & Document;

@Schema({
  toJSON: {
    transform: (doc, ret) => {
      const r = ret as Record<string, unknown>;

      r['id'] = r['_id']?.toString();
      delete r['_id'];
      delete r['__v'];

      return r;
    },
  },
})
export class Cat {
  @Prop({ required: true })
  name: string;

  @Prop()
  age: number;

  @Prop()
  breed: string;
}

export const CatSchema = SchemaFactory.createForClass(Cat);
