import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// @Schema() tells Mongoose this is a database model
// @ObjectType() tells GraphQL this is a returnable type
@Schema()
@ObjectType()
export class Genre extends Document {
  // MongoDB's _id is an ObjectId, but we expose it as a string `id` in GraphQL
  @Field(() => ID) // ID scalar in GraphQL = string representation of ObjectId
  id: string;

  @Prop({ required: true }) // Mongoose: creates a `name` field in the DB
  @Field()                  // GraphQL: exposes `name` in the schema
  name: string;
}

// This generates the Mongoose schema from the class decorators above
export const GenreSchema = SchemaFactory.createForClass(Genre);