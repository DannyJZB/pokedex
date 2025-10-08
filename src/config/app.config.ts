//Se mapean las variables de entorno a un objeto de variables de entorno
//Esta clase valida a nivel de los componentes
export const EnvConfiguration = () => ({
    environment: process.env.NODE_ENV || 'dev',
    mongoDb: process.env.MONGODB,
    port: process.env.PORT || 3002,
    defaultLimit: Number(process.env.DEFAULT_LIMIT) || 7 //El archivo joi.validations se ejecuta primero, por eso cuando llega a este punto trae el valor real del .env o el valor por defecto de joi
})