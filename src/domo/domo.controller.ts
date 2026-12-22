import { Controller,DefaultValuePipe,Get, ParseIntPipe, Query } from '@nestjs/common';
import { DomoService } from './domo.service.js';

@Controller('domo')
export class DomoController {
    constructor(
        private readonly domoService:DomoService
    ){}
    @Get('token')
    getToken(){
        return this.domoService.getAccessToken()
    }
    @Get('dataset')
    getDataSet(
         @Query('limit',new DefaultValuePipe(10),ParseIntPipe) limit:number,
         @Query('offset', new DefaultValuePipe(0),ParseIntPipe) offset:number
    ){
        return this.domoService.getDataSet(limit,offset)
    }
}
