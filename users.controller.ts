import { Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('users') // users will works as prefix 
export class UsersController {
           
    @Get('getUsers') // /users/getUser is going to be the route for this 
    getUsers(){
        return{
            message:'return all the users'
        }
    }
    @Post('register') //so the route will be like /users/register and post is used to add the data
    register(){
        return {
            message:'user register successfully'
        }
    }
    
    @Put('update') // so the route is going to be like /users/update and put is used to update
    userUpdate(){
        return{
            message:'Updated the user information successfully'
        }
    }
     @Delete('delete') // so for this the route is going to like /users/delete and this is delete
     deleteUser(){
        return{
            message:'User is deleted successfully'
        }
     }
     @Get(':id')   // the route is will be like /users/5
     findUser(@Param() param:any){
         return param
     }
}
