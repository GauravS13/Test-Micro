import { Controller, Get } from '@nestjs/common';
import { Service3Service } from './service3.service';

@Controller('service3')
export class Service3Controller {
  constructor(private readonly svc: Service3Service) {}

  @Get('ping')
  ping() {
    return this.svc.getStatus();
  }
}
