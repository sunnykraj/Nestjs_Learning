import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom, timeout } from 'rxjs';

@Injectable()
export class DomoService {
    private accessToken: string | null = null;
    private tokenExpiresAt = 0;
    constructor(
        private readonly httpService:HttpService,
        private readonly configService:ConfigService
    ){}
    //we don't have the domo access so we are going to return this response thinking that this is domo response
    // async getAccessToken(){
    //     const response={
    //         access_token:'dummy access token',
    //         token_type:'Bearer',
    //         expires_In:2000
    //     }
    //     return response
    // }
  async getAccessToken():Promise<string> {
    if(this.accessToken && Date.now() < this.tokenExpiresAt){
    console.log('Using cached token');
    return this.accessToken;
  }
  console.log('Requesting new token');
  const clientId = this.configService.getOrThrow<string>(
    'DOMO_CLIENT_ID',
  );
  const clientSecret = this.configService.getOrThrow<string>(
    'DOMO_CLIENT_SECRET',
  );
  const response = await firstValueFrom(
  this.httpService.post(
    'http://localhost:3000/mock-oauth/token',
    {
      grant_type: 'client_credentials',
    },
    {
      auth: {
        username: clientId,
        password: clientSecret,
      },
      timeout: 5000,
    },
  ),
);

  this.accessToken = response.data.access_token
  this.tokenExpiresAt = Date.now()+(response.data.expires_in - 60) * 1000
  return this.accessToken!;
}

}
