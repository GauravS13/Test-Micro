import { Module } from '@nestjs/common';
import { Service7Controller } from './service7.controller';
import { Service7Service } from './service7.service';

@Module({
  controllers: [Service7Controller],
  providers: [Service7Service],
})
export class Service7Module {}
