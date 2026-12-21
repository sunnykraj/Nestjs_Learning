import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import axios, { Axios, AxiosError } from 'axios';

@Injectable()
export class ExternalApiService {
    constructor(
        private readonly httpService:HttpService
    ){}
   
    async getUser(){
       try{
           const  getResponse = await firstValueFrom(
            this.httpService.get('https://jsonplaceholder.typicode.com/users',
                {headers:{
                    Authorization:`Bearer`,
                    Accept:'application/json'
                }}  
            )
        )
        return getResponse.data
       }catch(error){
          if(error instanceof AxiosError){
            console.log('External Api Errror',error.message)
          }
          throw new HttpException('Failed to fetch the external error',HttpStatus.BAD_GATEWAY)
       }
    }
    

}
