import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GenresService } from './genres.service';
import { GenresResolver } from './genres.resolver';
import { Genre, GenreSchema } from '../entities/genre.entity';

@Module({
  imports: [
    // MongooseModule -> The main module that enables MongoDB connection in NestJS
    // forFeature    -> Registers specific models (tables) for THIS module only
    // name          -> The name of the model so we can @InjectModel(Genre.name) later
    // schema        -> The validation rules and structure for this model in MongoDB
    MongooseModule.forFeature([{ name: Genre.name, schema: GenreSchema }])
  ],
  // Providers     -> The logic handlers: 
  // - Resolver    -> Handles GraphQL queries/mutations
  // - Service     -> Handles the database operations (CRUD)
  providers: [GenresResolver, GenresService],
})
export class GenresModule {}