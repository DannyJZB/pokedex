import { join } from 'path';
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { PokemonModule } from './pokemon/pokemon.module';
import { MongooseModule } from '@nestjs/mongoose';
import { CommonModule } from './common/common.module';

@Module({
  imports: [

    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    MongooseModule.forRoot('mongodb+srv://djzunigabarrantescr2023_db_user:CH4Pger6VrKEDtl0@pokemoncluster.aj91qjr.mongodb.net/nest-pokemon?retryWrites=true&w=majority&appName=PokemonCluster'),
    PokemonModule,
    CommonModule],
})
export class AppModule { }
