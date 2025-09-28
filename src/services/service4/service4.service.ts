import { Injectable } from '@nestjs/common';

@Injectable()
export class Service4Service {
  getStatus() {
    return {
      service: 'service4',
      status: 'ok',
      message: 'pong'
    };
  }
}
