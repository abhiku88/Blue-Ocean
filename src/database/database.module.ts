import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { mongooseConfig } from './mongoose.config';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forRootAsync(mongooseConfig),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}