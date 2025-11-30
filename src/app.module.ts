import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { DataModule } from './data/data.module';
import { TrackModule } from './track/track.module';

@Module({
  imports: [UserModule, DataModule, TrackModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
