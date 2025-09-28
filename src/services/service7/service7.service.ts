import { Injectable } from '@nestjs/common';

@Injectable()
export class Service7Service {
  getStatus() {
    return {
      service: 'service7',
      status: 'ok',
      message: 'pong'
    };
  }
}
