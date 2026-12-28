import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';

import { BasicAuthGuard } from 'src/common/guards/basic-auth.guard';

type User = { email: string; password: string };
const users: User[] = [];

@Controller('basic')
export class BasicController {
  constructor() {}

  @UseGuards(BasicAuthGuard)
  @Get('users')
  users() {
    return users;
  }

  @Post('login')
  login(@Body() loginBody: { email: string; password: string }) {
    const body = loginBody;

    users.push(body);

    return users[users.length - 1];
  }
}
