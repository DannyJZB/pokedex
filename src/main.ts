import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v2');

  app.useGlobalPipes(
    new ValidationPipe({
      /**
       * whitelist y forbidNonWhitelisted: Eliminan automaticamente todas todas las propiedades del cuerpo que no esten definidas en el DTO
       */
      whitelist: true,
      forbidNonWhitelisted: true,
      /**
       * Se transforma el dto en el tipo de dato que estamos esperando, por que se usa en el controller asi findAll(@Query() queryParams: PaginationDto) pero PaginationDto tiene los datos como number, pero como vienen desde la url los recibe como string. 
       * Entonces con este cambio los va a recibir como number
       */
      transform: true,
      transformOptions: {
        enableImplicitConversion: true
      }
    })
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
