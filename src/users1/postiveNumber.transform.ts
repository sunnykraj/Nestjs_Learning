import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class positiveNumberPipe implements PipeTransform{
    transform(value: string): number {
        const number=Number(value)
        if(!Number.isInteger(number) || number <= 0){
            throw new BadRequestException('id must be a postive number')
        }
         return number
    }
   
}