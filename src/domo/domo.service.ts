import { BadGatewayException, Injectable,HttpException,ForbiddenException,ServiceUnavailableException,HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom, timeout } from 'rxjs';
import { isAxiosError } from 'axios';
import { EmployeeResponseSet } from './dto/employee-response.dto.js';
import type { Cache } from 'cache-manager';
import { Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { domoEmployeeDto } from './dto/domo-employee.dto.js';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Injectable()
export class DomoService {
    private accessToken: string | null = null;
    private tokenExpiresAt = 0;
    private clearTokencaches():void{
        this.accessToken = null,
        this.tokenExpiresAt = 0
    }
    private TransformEmployee(
        employees:{
           id:number,name:string, department: string;
        }[]
    ): EmployeeResponseSet[]{
        return employees.map((employee)=>({
           employeeId:employee.id,
           employeeName:employee.name,
           departmentName:employee.department
        }))
    }
    constructor(
        private readonly httpService:HttpService,
        private readonly configService:ConfigService,

        @Inject(CACHE_MANAGER)
        private readonly cacheManager: Cache,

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
 private async fetchDataFromApi(limit:number ,offset:number){
    for(let attemt=0;attemt<2;attemt++){
         try{
        const accessToken = await this.getAccessToken();
        const response = await firstValueFrom(
            this.httpService.get(
                'http://localhost:3000/mock-oauth/dataset',
                {
                    headers:{
                        Authorization:`Bearer ${accessToken}`,
                        Accept:'application/json'
                    },params:{
                        limit,offset
                    },
                    timeout:5000
                }
            )
        )
        const validateEmployees = await this.validatesEmployee(response.data.data)
        return {
            data:this.TransformEmployee(validateEmployees),
            total:response.data.total,
            limit:response.data.limit,
            offset:response.data.offset
        }
    }catch(error){
        if(isAxiosError(error) && error.response?.status === 401){
            this.clearTokencaches()
        }
        if(attemt===0){
            console.log('token is expired requesting for the new token')
            continue
        }
       this.handleDomoError(error)
    }
}
 throw new BadGatewayException(
    'Unable to authenticate with dataset API',
  );
    }
    
   
    private async validatesEmployee(
        data:unknown
    ): Promise<domoEmployeeDto[]>{
        if(!Array.isArray(data)){
            throw new BadGatewayException('Invalid Domo response: expected an array')
        }
        const employees = plainToInstance(
            domoEmployeeDto,data
        )
        for(const employee of employees){
            const error =await validate(employee)
            if(error.length>0){
                console.log('')
                throw new BadGatewayException('Invalid employee data received from domo')
            }
        }
        return employees
    }
    private handleDomoError(error:unknown): never{
    
if(isAxiosError(error)){
    const status= error.response?.status
    switch(status){
        case 403: throw new ForbiddenException('Domo dataset access denied')
        case 429: throw new HttpException('Domo api limit exceeded',HttpStatus.SERVICE_UNAVAILABLE)
        case 500:
        case 503: throw new ServiceUnavailableException('Domo service is unavailable')
        default: throw new BadGatewayException( 'Domo API request failed')
    } 
}
throw new BadGatewayException('Unexpected error while fetching Domo data')

  }
 async getDataSet(limit = 10, offset = 0) {

  const cacheKey = `domo_dataset_${limit}_${offset}`;
  const cachedData = await this.cacheManager.get(cacheKey);

  if (cachedData !== undefined && cachedData !== null) {
    console.log('Returning cached dataset');
    return cachedData;
  }
  console.log('Fetching dataset from API');
  const data = await this.fetchDataFromApi(
    limit,
    offset,
  );
  await this.cacheManager.set(
    cacheKey,
    data,
    60000,
  );
  return data;
}
}
