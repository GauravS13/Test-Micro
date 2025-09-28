import { Controller, Get } from '@nestjs/common';
import { Service10Service } from './service10.service';

@Controller('service10')
export class Service10Controller {
  constructor(private readonly svc: Service10Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
