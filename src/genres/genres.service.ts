import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateGenreDto } from '../dto/create-genre.dto';
import { UpdateGenreDto } from '../dto/update-genre.dto';
import { Genre } from '../entities/genre.entity';

@Injectable()
export class GenresService {
  // Inject the Mongoose model
  constructor(@InjectModel(Genre.name) private genreModel: Model<Genre>) {}

  async create(createGenreDto: CreateGenreDto): Promise<Genre> {
    const newGenre = new this.genreModel(createGenreDto);
    return newGenre.save(); // Saves to MongoDB
  }

  async findAll(): Promise<Genre[]> {
    return this.genreModel.find().exec(); // Fetches all from MongoDB
  }

  async findOne(id: string): Promise<Genre> {
    const genre = await this.genreModel.findById(id).exec();
    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return genre;
  }

  async update(id: string, updateGenreDto: UpdateGenreDto): Promise<Genre> {
    const existingGenre = await this.genreModel
      .findByIdAndUpdate(id, updateGenreDto, { new: true }) // { new: true } returns the updated document
      .exec();
      
    if (!existingGenre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return existingGenre;
  }

  async remove(id: string): Promise<Genre> {
    const deletedGenre = await this.genreModel.findByIdAndDelete(id).exec();
    if (!deletedGenre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }
    return deletedGenre;
  }
}