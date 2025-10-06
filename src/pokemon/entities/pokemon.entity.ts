import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose'

@Schema()
export class Pokemon extends Document {
    // id: string //Mongo me lo da

    @Prop({
        unique: true,
        index: true,
    })
    name: string;

    @Prop({
        unique: true,
        index: true,
    })
    no: number;
}

//Esto indica las reglas, columnas que va usar en la base de datos
export const PokemonSchema = SchemaFactory.createForClass(Pokemon);