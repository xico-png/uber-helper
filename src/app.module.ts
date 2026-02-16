import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppService } from './app.service';
import { FixedRunModule } from './fixed_run/fixed_run.module';
import { SingleRunModule } from './single_run/single_run.module';
import { DayRunModule } from './day_run/day_run.module';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3307,
      username: 'root',
      password: 'root',
      database: 'todo',
      autoLoadEntities: true,
      synchronize: true,
    }), FixedRunModule, SingleRunModule, DayRunModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
