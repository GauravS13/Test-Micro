import { Injectable } from '@nestjs/common';

@Injectable()
export class Service3Service {
  getStatus() {
    return {
      service: 'service3',
      status: 'ok',
      message: 'pong'
    };
  }
}
