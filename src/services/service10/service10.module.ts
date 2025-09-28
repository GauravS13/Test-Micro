import { Module } from '@nestjs/common';
import { Service10Controller } from './service10.controller';
import { Service10Service } from './service10.service';

@Module({
  controllers: [Service10Controller],
  providers: [Service10Service],
})
export class Service10Module {}
