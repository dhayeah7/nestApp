import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class BasicAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const header = request.headers.authorization;

    if (!header?.startsWith('Basic ')) {
      throw this.unauthorized();
    }

    const decoded = Buffer.from(
      header.slice('Basic '.length),
      'base64',
    ).toString('utf8');
    const separatorIndex = decoded.indexOf(':');
    const username = decoded.slice(0, separatorIndex);
    const password = decoded.slice(separatorIndex + 1);

    const expectedUsername = process.env.SETTINGS_AUTH_USER ?? 'admin';
    const expectedPassword = process.env.SETTINGS_AUTH_PASS ?? 'password';

    if (username !== expectedUsername || password !== expectedPassword) {
      throw this.unauthorized();
    }

    return true;
  }

  private unauthorized(): UnauthorizedException {
    return new UnauthorizedException('Invalid credentials');
  }
}
