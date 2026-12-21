import {
  Controller,
  Post,
  Headers,
  Body,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';

@Controller('mock-oauth')
export class MockOauthController {

  @Post('token')
  getToken(
    @Headers('authorization') authorization: string,
    @Body() body: { grant_type: string },
  ) {

    if (!authorization?.startsWith('Basic ')) {
      throw new UnauthorizedException(
        'Missing Basic authentication',
      );
    }

    const encoded = authorization.slice(6);

    const decoded = Buffer.from(
      encoded,
      'base64',
    ).toString('utf8');

    const separatorIndex = decoded.indexOf(':');

    if (separatorIndex === -1) {
      throw new UnauthorizedException(
        'Invalid credentials format',
      );
    }

    const clientId = decoded.slice(0, separatorIndex);
    const clientSecret = decoded.slice(separatorIndex + 1);

    if (
      clientId !== process.env.DOMO_CLIENT_ID ||
      clientSecret !== process.env.DOMO_CLIENT_SECRET
    ) {
      throw new UnauthorizedException(
        'Invalid client credentials',
      );
    }

    if (body?.grant_type !== 'client_credentials') {
      throw new BadRequestException(
        'Unsupported grant type',
      );
    }

    return {
      access_token: 'mock_access_token_123',
      token_type: 'Bearer',
      expires_in: 3600,
    };
  }
}