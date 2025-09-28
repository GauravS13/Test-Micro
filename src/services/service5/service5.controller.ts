import { Controller, Get } from '@nestjs/common';
import { Service5Service } from './service5.service';

@Controller('service5')
export class Service5Controller {
  constructor(private readonly svc: Service5Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
