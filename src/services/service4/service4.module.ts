import { Module } from '@nestjs/common';
import { Service4Controller } from './service4.controller';
import { Service4Service } from './service4.service';

@Module({
  controllers: [Service4Controller],
  providers: [Service4Service],
})
export class Service4Module {}
