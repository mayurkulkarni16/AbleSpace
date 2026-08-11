import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService, AuthSession } from './auth.service';
import { GuestLoginDto } from './dto/guest-login.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('guest')
  @HttpCode(HttpStatus.OK)
  guestLogin(@Body() dto: GuestLoginDto): Promise<AuthSession> {
    return this.authService.guestLogin(dto);
  }
}
