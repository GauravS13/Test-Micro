import { Injectable } from '@nestjs/common';

@Injectable()
export class Service10Service {
  getStatus() {
    return {
      service: 'service10',
      status: 'ok',
      message: 'pong'
    };
  }
}
