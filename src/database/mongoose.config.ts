import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

export const mongooseConfig = {
  useFactory: (configService: ConfigService) => ({
    uri: configService.get<string>('app.mongoUri'),
  }),
  inject: [ConfigService],
};