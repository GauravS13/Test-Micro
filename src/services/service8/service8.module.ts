import { Module } from '@nestjs/common';
import { Service8Controller } from './service8.controller';
import { Service8Service } from './service8.service';

@Module({
  controllers: [Service8Controller],
  providers: [Service8Service],
})
export class Service8Module {}
