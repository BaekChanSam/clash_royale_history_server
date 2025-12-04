import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClashRoyaleModule } from './clash-royale/clash-royale.module';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: ['.env'],
    }),
    ClashRoyaleModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
