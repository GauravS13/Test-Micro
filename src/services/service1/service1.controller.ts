import { Controller, Get } from '@nestjs/common';
import { Service1Service } from './service1.service';

@Controller('service1')
export class Service1Controller {
  constructor(private readonly svc: Service1Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
