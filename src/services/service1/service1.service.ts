import { Injectable } from '@nestjs/common';

@Injectable()
export class Service1Service {
  getStatus() {
    return {
      service: 'service1',
      status: 'ok',
      message: 'pong'
    };
  }
}
