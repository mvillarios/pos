/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';

@Injectable()
export class PruebaService {
  putHello(): string {
    return 'Esto es un put Hola!';
  }
}
