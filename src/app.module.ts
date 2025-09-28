import { Module } from '@nestjs/common';
import { Service1Module } from './services/service1/service1.module';
import { Service2Module } from './services/service2/service2.module';
import { Service3Module } from './services/service3/service3.module';
import { Service4Module } from './services/service4/service4.module';
import { Service5Module } from './services/service5/service5.module';
import { Service6Module } from './services/service6/service6.module';
import { Service7Module } from './services/service7/service7.module';
import { Service8Module } from './services/service8/service8.module';
import { Service9Module } from './services/service9/service9.module';
import { Service10Module } from './services/service10/service10.module';

@Module({
  imports: [
    Service1Module,
    Service2Module,
    Service3Module,
    Service4Module,
    Service5Module,
    Service6Module,
    Service7Module,
    Service8Module,
    Service9Module,
    Service10Module,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
