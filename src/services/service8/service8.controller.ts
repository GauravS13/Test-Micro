import { Controller, Get } from '@nestjs/common';
import { Service8Service } from './service8.service';

@Controller('service8')
export class Service8Controller {
  constructor(private readonly svc: Service8Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
