import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() body) {
    return this.authService.register(body);
  }
  
  @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Request() req) {
  return this.authService.login(req.user);
}

}
