import { Controller ,Get} from '@nestjs/common';
import { ExternalApiService } from './external-api.service.js';

@Controller('external-api')
export class ExternalApiController {
   constructor(
    private readonly externalApiService:ExternalApiService
   ){}

   @Get('users')
   getUser(){
    return this.externalApiService.getUser()
   }
}
