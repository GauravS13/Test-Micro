import { Module } from '@nestjs/common';
import { Service9Controller } from './service9.controller';
import { Service9Service } from './service9.service';

@Module({
  controllers: [Service9Controller],
  providers: [Service9Service],
})
export class Service9Module {}
