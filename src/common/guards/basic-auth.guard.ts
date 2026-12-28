import { Request, Response } from 'express';
import {
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';

export class BasicAuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();

    console.log('request ->', JSON.stringify(request.headers, null, 2));

    const authorization = request.headers.authorization;

    if (!authorization?.startsWith('Basic')) {
      response.setHeader(
        'WWW-Authenticate',
        'Basic realm="Access to the app", charset="UTF-8"',
      );
      throw new UnauthorizedException();
    }
    console.log('authorization ->', JSON.stringify(authorization, null, 2));

    const encoded = authorization.split(' ')[1];
    console.log('encoded ->', JSON.stringify(encoded, null, 2));

    const decoded = Buffer.from(encoded, 'base64').toString('utf-8');
    console.log('decoded ->', JSON.stringify(decoded, null, 2));

    return true;
  }
}
