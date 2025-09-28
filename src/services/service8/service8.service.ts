import { Injectable } from '@nestjs/common';

@Injectable()
export class Service8Service {
  getStatus() {
    return {
      service: 'service8',
      status: 'ok',
      message: 'pong'
    };
  }
}
