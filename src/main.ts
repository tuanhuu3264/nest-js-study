import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  // Create HTTP application
  const app = await NestFactory.create(AppModule);

  // Connect gRPC microservice
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: ['user', 'account', 'profile', 'credential'],
      protoPath: [
        join(__dirname, '../proto/user.proto'),
        join(__dirname, '../proto/account.proto'),
        join(__dirname, '../proto/profile.proto'),
        join(__dirname, '../proto/credential.proto'),
      ],
      url: process.env.GRPC_URL || '0.0.0.0:5000',
    },
  });

  // Start all microservices
  await app.startAllMicroservices();

  // Start HTTP server
  await app.listen(process.env.PORT ?? 3000);

  console.log(`HTTP Server running on: ${process.env.PORT ?? 3000}`);
  console.log(`gRPC Server running on: ${process.env.GRPC_URL || '0.0.0.0:5000'}`);
}
bootstrap();
