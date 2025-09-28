import { Module } from '@nestjs/common';
import { Service5Controller } from './service5.controller';
import { Service5Service } from './service5.service';

@Module({
  controllers: [Service5Controller],
  providers: [Service5Service],
})
export class Service5Module {}
