import { Injectable } from '@nestjs/common';

@Injectable()
export class Service5Service {
  getStatus() {
    return {
      service: 'service5',
      status: 'ok',
      message: 'pong'
    };
  }
}
