import { Body, Controller, Get, Post, Param, Patch, Delete, Query } from "@nestjs/common";
import { User1DTO } from "./user.dto.js";

@Controller('user1')
export class User1Controller{
   
@Post('register')
createUser1(@Body() body:User1DTO):string{
    console.log('Currently we are inside the post route using DTO')
   return `my name is ${body.name} and my age ${body.age} and contact detail is ${body.email}`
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
@Get(':id')
searchOneUser(@Param('id') id:string){
    console.log('Currently we are inside the get route using Id')
    return{
        message:'user id found',
        id
    }
}
@Patch('update')
updateUser(@Body() body:User1DTO){
    console.log('Currently we are inside the patch route using DTO')
    return{
        message:'user data is update with given data',
        body
    }
}
 @Patch(':id')
 updateUserWithId(@Param('id') id:string){
    console.log('Currently we are inside the patch route using id')
    return {
        message:'user data is update with given Id',
        id
    }
 }
 @Delete('delete')
    deleteUser(@Body() body:User1DTO){
        console.log('Currently we are inside the delete route using DTO')
       return{
        message:'user is delete by database with the given data',
        body
       }
    }
 @Delete(':id')
 deleteUserWithId(@Param('id') id:string){
    console.log('Currently we are inside the delete route using id')
    return {
        message:'user is delete from the database with given Id',
        id
    }
 }
}