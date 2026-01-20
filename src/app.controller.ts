import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return { status: 'ok', message: 'Server is running' };
  }

  @Get()
  root() {
    return { message: 'NestJS Course Service API' };
  }
}
