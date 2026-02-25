import { PruebaService } from './prueba.service';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [PruebaService, AppService],
})
export class AppModule {}
