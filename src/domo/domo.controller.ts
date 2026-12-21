import { Controller,Get } from '@nestjs/common';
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
    getDataSet(){
        return this.domoService.getDataSet()
    }
}
