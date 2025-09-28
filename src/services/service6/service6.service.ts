import { Injectable } from '@nestjs/common';

@Injectable()
export class Service6Service {
  getStatus() {
    return {
      service: 'service6',
      status: 'ok',
      message: 'pong'
    };
  }
}
