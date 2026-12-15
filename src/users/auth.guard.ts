import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";

@Injectable()
export class AuthGuard implements CanActivate{
    constructor(private readonly reflactor:Reflector){}
    canActivate(context: ExecutionContext): boolean {
        console.log('Guard executed')
        // const request = context.switchToHttp().getRequest();
        // const apikey=request.headers['x-api-key']
        // console.log(apikey)
        // if(apikey === 'sunny123'){
        //     console.log('access granted')
        //     return true;
        // }
        // console.log('access denied')
        // return false
       const requiredRoles = this.reflactor.getAllAndOverride<string[]>(
        'roles',[context.getHandler(),context.getClass()]
       )
       if(!requiredRoles || requiredRoles.length===0){return true}
        const request = context.switchToHttp().getRequest()
        const userRole = request.headers['x-role']
        console.log(userRole)
        console.log(requiredRoles)
        return requiredRoles.includes(userRole)
    }
}
