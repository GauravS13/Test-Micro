import { Controller, Get } from '@nestjs/common';
import { Service7Service } from './service7.service';

@Controller('service7')
export class Service7Controller {
  constructor(private readonly svc: Service7Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
