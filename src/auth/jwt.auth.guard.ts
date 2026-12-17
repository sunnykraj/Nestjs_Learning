import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { JwtService } from "@nestjs/jwt";


@Injectable()
export class JwtAuthGuard implements CanActivate{
    constructor(private readonly jwtService:JwtService){}
     async canActivate(context: ExecutionContext): Promise<boolean>  {
        const request = context.switchToHttp().getRequest();
        const authorization= request.headers.authorization;
        if(!authorization){
            throw new UnauthorizedException('Token missing')
        }
        const [type,token]=authorization.split(' ');
        if(type !== 'Bearer'|| !token){
            throw new UnauthorizedException('Invalid Token format')
        }
        try{
              const payload=await this.jwtService.verifyAsync(token)
              request.user = payload
              return true;
        }catch{
            throw new UnauthorizedException('Token is expired or Invalid')
        }
        
    }
}