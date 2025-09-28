import { Module } from '@nestjs/common';
import { Service6Controller } from './service6.controller';
import { Service6Service } from './service6.service';

@Module({
  controllers: [Service6Controller],
  providers: [Service6Service],
})
export class Service6Module {}
