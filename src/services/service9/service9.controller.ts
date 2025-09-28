import { Controller, Get } from '@nestjs/common';
import { Service9Service } from './service9.service';

@Controller('service9')
export class Service9Controller {
  constructor(private readonly svc: Service9Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
