import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly jwtService:JwtService){}

    async login(email:string,password:string){
        if(email!=="sunny@gmail.com" || password!=="12345"){
            throw new UnauthorizedException("Invalid credentials")
        }
        const payload={
            sub:1,
            email:email,
            role:'admin'
        }
        const access_Token = await this.jwtService.signAsync(payload)
        return{
            message:'Login successful',
            access_Token
        }
    }
}
