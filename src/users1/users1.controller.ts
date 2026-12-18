import { Body, Controller, Get, Post, Param, Patch, Delete, Query } from "@nestjs/common";
import { User1DTO } from "./user1.dto.js";
import { User1Sevices } from "./user1.services.js";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard.js";
import { Roles } from "./roles.decorators.js";
import { UseInterceptors } from "@nestjs/common";
import { TransformInterceptor } from "./transform.interceptor.js";
import { LoggingInterceptor } from "./logging.interceptor.js";
import { JwtAuthGuard } from "../auth/jwt.auth.guard.js";


@Controller('user1')
export class User1Controller{
     constructor(
        private readonly userservice:User1Sevices
     ){}
    @UseGuards(JwtAuthGuard) 
   @Get('profile')
   getProfile(){
    return 'protected API access successfully'
   }

@Post('register')
createUser1(@Body() body:User1DTO){
    console.log('Currently we are inside the post route using DTO')
  // return `my name is ${body.name} and my age ${body.age} and contact detail is ${body.email}`
  return this.userservice.createUser(body)
}
@Post(':id')
signUp(@Param('id') id:string ){
   console.log('Currently we are inside the post route using Id')
    return {
        message:'user registered successfully',
       id
    }
}
@Get('search')
searchUser(@Query('name') name:string){
console.log('Currently we are inside the get route using DTO')
    return {
        message:'User is found',
        name
    }
}

@Roles('user','admin')
@UseGuards(AuthGuard)
@UseInterceptors(TransformInterceptor)
@UseInterceptors(LoggingInterceptor)
@Get()
searchAllUser(){
    console.log('Currently we are inside the get route using Id')
    // in the service part we can write the business logic as per requirement and from controller we can call that
    return this.userservice.getUser()  
}

@UseGuards(AuthGuard)
@Roles('admin')
@Patch(':email')
updateUser(@Param('email') email:string,
    @Body() body:User1DTO){
    console.log('Currently we are inside the patch route using DTO')
    return this.userservice.updateUser(email,body)
}
//  @Patch(':id')
//  updateUserWithId(@Param('id') id:string){
//     console.log('Currently we are inside the patch route using id')
//     return {
//         message:'user data is update with given Id',
//         id
//     }
//  }
@UseGuards(JwtAuthGuard,AuthGuard)
@Roles('admin')
 @Delete(':email')
    deleteUser(@Param('email') email:string){
        console.log('Currently we are inside the delete route using DTO')
       return this.userservice.deleteUser(email)
    }
//  @Delete(':id')
//  deleteUserWithId(@Param('id') id:string){
//     console.log('Currently we are inside the delete route using id')
//     return {
//         message:'user is delete from the database with given Id',
//         id
//     }
//  }
}