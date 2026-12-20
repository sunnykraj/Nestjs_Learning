import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { PasswordService } from './password.service.js';
import { OnModuleInit } from '@nestjs/common';

@Injectable()
export class AuthService implements OnModuleInit {
    async onModuleInit(){
        await this.initializeDemoUser()
    }
    private demoUser:{
        email:string,passwordHash:string
    } | null = null;
    constructor(private readonly jwtService:JwtService,
                 private readonly configService:ConfigService,
                 private readonly passwordService:PasswordService
    ){}
    private refreshSession=new Map<string,string>();
      
    async login(email:string,password:string){
        console.log('login executed')
        // if(email!=="sunny@gmail.com" || password!=="12345"){
        //     throw new UnauthorizedException("Invalid credentials")
        // }
        if(!this.demoUser || email !== this.demoUser.email){
            throw new UnauthorizedException('Invalid credentials')
        }
        const isValidPassword = await this.passwordService.verifyHash(this.demoUser.passwordHash,password)
        if(!isValidPassword){throw new UnauthorizedException('Invalid credentials')}
        return this.generateToken(1,email,'admin');
        // console.log('before the payload')
        // const payload={
        //     sub:1,
        //     email:email,
        //     role:'admin'
        // }
        // console.log('after the payload and befor the the token is generated')
        // const access_Token = await this.jwtService.signAsync(payload)
        // console.log(access_Token)
        // return{
        //     message:'Login successful',
        //     access_Token
        // }
        // console.log(payload)
        // try{
        //      const access_Token = await this.jwtService.signAsync(payload)
        //      console.log('token is generated')
        //       return{
        //     message:'Login successful',
        //     access_Token
        // }
        // }catch(error){
        //     console.error('Invalid token',error)
        //     throw error
        // }
    }
    private async generateToken(
        userId:number,email:string,role:string
    ){
        const payload={
            sub:userId,
            email,
            role
        }
        const refreshId=randomUUID();
        const access_Token = await this.jwtService.signAsync(payload,{
            secret: this.configService.getOrThrow<string>('JWT_SECRET'), 
            expiresIn: '15m'
        })
        
       const refreshToken=await this.jwtService.signAsync(
        {...payload,
            jti:refreshId,
            tokenType:'refresh'
        },{
            secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
            expiresIn:'7d'
        }
       )
       this.refreshSession.set(refreshId,String(userId))
       return{
        access_Token,refreshToken
       }
    }
    async refresh(refreshToken:string){
        let payload:{
            sub: number,
            email:string,
            role:string,
            jti:string,
            tokenType:string
        }
        try{
            payload= await this.jwtService.verifyAsync(refreshToken,
                {secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET')}
            )
        }catch{
            throw new UnauthorizedException('Invalid or expried token')
        }
        console.log('Token Type:', payload.tokenType);
        console.log('Refresh ID:', payload.jti);
        console.log('User ID:', String(payload.sub));
        if(payload.tokenType !== 'refresh' || !payload.jti || 
            this.refreshSession.get(payload.jti) !== String(payload.sub)
        ){
            throw new UnauthorizedException('Invalid refresh session')
        }
        this.refreshSession.delete(payload.jti)
        return this.generateToken(
            payload.sub,
            payload.email,
            payload.role
        )
    }
    async logout(refresh_token:string){
          let payload:{
            sub:number,
           jti:string,
           tokenType:string
          }

          try{
            payload = await this.jwtService.verifyAsync(refresh_token,
                {secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET')}
            )
          }catch{
            throw new UnauthorizedException('Invalid or expired refresh token')
          }
          if(payload.tokenType !== 'refresh' || !payload.jti ||
            this.refreshSession.get(payload.jti) !== String(payload.sub)
          ){
            throw new UnauthorizedException('Invalid refresh session')
          }
          this.refreshSession.delete(payload.jti)
          return {
            message:'Logout Sucessfully'
          }
    }
    async initializeDemoUser(){
        this.demoUser = {
            email:'sunny@gmail.com', passwordHash: await this.passwordService.hashPassword('12345')
        }
    }
}
