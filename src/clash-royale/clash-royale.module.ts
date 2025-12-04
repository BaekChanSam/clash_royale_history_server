import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ClashRoyaleController } from './clash-royale.controller';
import { ClashRoyaleService } from './clash-royale.service';
import { ClashRoyaleRepository } from './clash-royale.repository';

@Module({
  imports: [
    HttpModule.register({
      timeout: 10000,
      maxRedirects: 5,
    }),
  ],
  controllers: [ClashRoyaleController],
  providers: [ClashRoyaleService, ClashRoyaleRepository],
  exports: [ClashRoyaleService],
})
export class ClashRoyaleModule {}
