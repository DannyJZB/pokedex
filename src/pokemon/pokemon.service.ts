import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { isValidObjectId, Model } from 'mongoose';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Pokemon } from './entities/pokemon.entity';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class PokemonService {
	defaultLimit: number;

	//Se inyecta el modelo
	constructor(
		@InjectModel(Pokemon.name)
		private readonly pokemonModel: Model<Pokemon>,
		private readonly configService: ConfigService
	) {
		this.defaultLimit = configService.getOrThrow<number>('defaultLimit');
	}

	async create(createPokemonDto: CreatePokemonDto) {
		createPokemonDto.name = createPokemonDto.name.toLocaleLowerCase();

		try {
			const pokemon = await this.pokemonModel.create(createPokemonDto);
			return pokemon;
		} catch (error) {
			this.handleExceptions(error, 'create');
		}
	}

	findAll(paginationDto: PaginationDto) {
		const { limit = this.defaultLimit, offset = 0 } = paginationDto;
		return this.pokemonModel.find()
			.limit(limit)
			.skip(offset)
			.sort({
				no: 1// Ordena por el numero de forma ascendente
			})
			.select('-__v'); //Se elimina la columna __v
	}

	async findOne(term: string) {
		let pokemon: Pokemon | null = null;

		//Valida que el id sea numerico
		if (!isNaN(Number(term)))
			pokemon = await this.pokemonModel.findOne({ no: term }); //Se busca por el numero igual al ID

		//Se valida que id sea un mongoID para hacer la busqueda
		if (!pokemon && isValidObjectId(term))
			pokemon = await this.pokemonModel.findById(term);

		if (!pokemon)
			pokemon = await this.pokemonModel.findOne({ name: term.toLocaleLowerCase().trim() });

		if (!pokemon) throw new NotFoundException(`Pokemon with id, name or no "${term}" not found`);

		return pokemon;
	}

	async update(term: string, updatePokemonDto: UpdatePokemonDto) {
		const pokemon = await this.findOne(term); //Retorna la entidad de bases de datos

		if (updatePokemonDto?.name)
			updatePokemonDto.name = updatePokemonDto.name.toLocaleLowerCase();

		try {
			//Se envia el objeto updatePokemonDto por que es el objeto a modificar
			//{new: true} Se retorna el nuevo objeto, osea el objeto actualizado
			// const updatedPokemon = await pokemon.updateOne(updatePokemonDto, { new: true });
			await pokemon.updateOne(updatePokemonDto, { new: true });
		} catch (error) {
			this.handleExceptions(error, 'update');
		}

		//Se retorna el nuevo dato esparciendo las propiedes con pokemon.toJSON() y se actualiza los datos con updatePokemonDto
		return { ...pokemon.toJSON(), ...updatePokemonDto };
	}

	async remove(id: string) {
		// const pokemon = await this.pokemonModel.findById(id);
		// await pokemon?.deleteOne();
		// const result = await this.pokemonModel.findByIdAndDelete(id);

		const { deletedCount } = await this.pokemonModel.deleteOne({ _id: id });

		if (deletedCount === 0)
			throw new BadRequestException(`Pokemon with id "${id}" not found`);

		return;
	}

	private handleExceptions(error: any, action: string) {
		if (error.code === 11000) {
			throw new BadRequestException(`Pokemon exists in db ${JSON.stringify(error.keyValue)}`);
		} else {
			let message = "";
			switch (action) {
				case 'create':
					message = "Can't create Pokemon - Check server logs";
					break;
				case 'updte':
					message = "Can't update Pokemon - Check server logs";
					break;
				default:
					break;
			}
			throw new InternalServerErrorException(message);
		}
	}
}
