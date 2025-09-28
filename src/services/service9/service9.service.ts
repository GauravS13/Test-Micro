import { Injectable } from '@nestjs/common';

@Injectable()
export class Service9Service {
  getStatus() {
    return {
      service: 'service9',
      status: 'ok',
      message: 'pong'
    };
  }
}
