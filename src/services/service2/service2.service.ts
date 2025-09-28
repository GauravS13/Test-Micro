import { Injectable } from '@nestjs/common';

@Injectable()
export class Service2Service {
  getStatus() {
    return {
      service: 'service2',
      status: 'ok',
      message: 'pong'
    };
  }
}
