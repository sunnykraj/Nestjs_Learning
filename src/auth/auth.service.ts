import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly jwtService:JwtService){}
      
    async login(email:string,password:string){
        console.log('login executed')
        if(email!=="sunny@gmail.com" || password!=="12345"){
            throw new UnauthorizedException("Invalid credentials")
        }
        console.log('before the payload')
        const payload={
            sub:1,
            email:email,
            role:'admin'
        }
        // console.log('after the payload and befor the the token is generated')
        // const access_Token = await this.jwtService.signAsync(payload)
        // console.log(access_Token)
        // return{
        //     message:'Login successful',
        //     access_Token
        // }
        console.log(payload)
        try{
             const access_Token = await this.jwtService.signAsync(payload)
             console.log('token is generated')
              return{
            message:'Login successful',
            access_Token
        }
        }catch(error){
            console.error('Invalid token',error)
            throw error
        }
    }
}
