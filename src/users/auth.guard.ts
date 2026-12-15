import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class AuthGuard implements CanActivate{
    canActivate(context: ExecutionContext): boolean {
        console.log('Guard executed')
        const request = context.switchToHttp().getRequest();
        const apikey=request.header['x-api-key']
        if(apikey === 'sunny123'){
            return true;
        }
        return false
    }
}
