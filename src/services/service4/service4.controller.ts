import { Controller, Get } from '@nestjs/common';
import { Service4Service } from './service4.service';

@Controller('service4')
export class Service4Controller {
  constructor(private readonly svc: Service4Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
