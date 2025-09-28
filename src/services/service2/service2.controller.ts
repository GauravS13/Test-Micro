import { Controller, Get } from '@nestjs/common';
import { Service2Service } from './service2.service';

@Controller('service2')
export class Service2Controller {
  constructor(private readonly svc: Service2Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
