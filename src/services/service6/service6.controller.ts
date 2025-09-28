import { Controller, Get } from '@nestjs/common';
import { Service6Service } from './service6.service';

@Controller('service6')
export class Service6Controller {
  constructor(private readonly svc: Service6Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
