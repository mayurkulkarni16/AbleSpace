import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'node:crypto';
import { GuestLoginDto } from './dto/guest-login.dto';
import { AuthenticatedUser, JwtPayload } from './types/auth-user.interface';

export interface AuthSession {
  accessToken: string;
  user: AuthenticatedUser;
}

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  // Guests are not persisted anywhere - the signed JWT is their only session state.
  async guestLogin(dto: GuestLoginDto): Promise<AuthSession> {
    const user: AuthenticatedUser = {
      id: randomUUID(),
      displayName: dto.displayName?.trim() || 'Guest',
      role: 'guest',
    };

    const payload: JwtPayload = { sub: user.id, displayName: user.displayName, role: user.role };
    const accessToken = await this.jwtService.signAsync(payload);

    return { accessToken, user };
  }
}
