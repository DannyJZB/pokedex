import Joi from "joi";

//Se usa joi para validar que un objeto lusca de la manera esperada, si estas variables de entorno no calzan con las validaciones de Joi, entonces lanza error
//Joi valida que estas variables de entorno esten configuradas
//Joi valida a nivel del main.ts, por que usamos variables como process.env.PORT 
export const JoiValidationSchema = Joi.object({
    MONGODB: Joi.required(),
    PORT: Joi.number().default(3005),
    DEFAULT_LIMIT: Joi.number().default(6)
})