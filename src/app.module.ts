import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose'; // <-- Import MongooseModule
import { join } from 'path';
import { GenresModule } from './genres/genres.module';

@Module({
  imports: [
    // Replace the URI with your MongoDB connection string (e.g., from MongoDB Atlas or local)
    // nest-graphql-db this is the table name in mongo db
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/nest-graphql-db'),
    
    // this is for graphQl server setup
    GraphQLModule.forRoot<ApolloDriverConfig>({
      // this is for apollo server
      driver: ApolloDriver,
      // this is for auto schema file generation
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    }),
    GenresModule,
  ],
})
export class AppModule {}