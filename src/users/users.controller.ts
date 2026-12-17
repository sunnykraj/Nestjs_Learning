import { Body, Controller, Delete, Get, Param, ParseBoolPipe, ParseIntPipe, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { positiveNumberPipe } from './postiveNumber.transform.js';
import { JwtAuthGuard } from '../auth/jwt.auth.guard.js';

@Controller('users') // users will works as prefix 
export class UsersController {
       @UseGuards(JwtAuthGuard)    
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
    
    @Patch('update') // so the route is going to be like /users/update and put is used to update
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
    //  @Get(':id')   // for accessing  the parameter we use the param
    //  findUser(@Param('id',ParseIntPipe) id:number){
    //      return id
    //  }
    //  @Get('status')   // for accessing  the parameter we use the param
    //  findUser(@Query('active',ParseBoolPipe) active:boolean){
    //      return active
    //  }
    //  @Get('details/:id')   // for accessing  the parameter we use the param
    //  findUser(@Param('id',new ParseUUIDPipe({version:'4'})) id:string){
    //      return {
    //         message:'valid UUId',
    //         id
    //      }
    //  }
//     @Get('number/:id')
//     getNumber(@Param('id',ParseIntPipe) id:number){
//         console.log('the type of the id is ', typeof id)
//        return {
//     message: 'ParseIntPipe executed successfully',
//     id
//   }
//     }
  @Get('check/:id')
  checkNumber(@Param('id',positiveNumberPipe) id:number){
    return{
        message:'valid',
        id
    }
  }


     // this only of single parameter

     @Get(':id') // and route will be like /users/5
     getUser(@Param('id') id:string){
       return `finding user with id equal ${id}`;
     }
    
     @Post(':id') 
     createUser(@Param('id') id:String){
        return `created user with id equal ${id}`
     }
     @Patch(':id') 
     updateUser(@Param('id') id:string){
        return `updated user information with id equal ${id}`
     }
     @Delete(':id') 
     deletUser(@Param('id') id:string){
        return `deleted user with id equal ${id}`
     }

     // for multiple parameter and for this the route will be like /users/10/post/50
     @Get(':userId/posts/:postId') 
     findAllUser(
        @Param('userId') userId: string,
        @Param('postId') postId: string
     ){
        return{
            userId,postId
        }
     }

     @Post(':userId/posts/:postId')
     createPost(@Param('userId') userId:string,
    @Param('postId') postId:string){
        return {
            userId,postId
        }
    }
     @Patch(':userId/post/:postId')
     updatePost(@Param('userId') userId: string,
          @Param('postId') postId:string){
        return {
            userId,postId
        }
     }
     @Delete(':userId/posts/:postId')
     deletePost(@Param('userId') userId:string,
    @Param('postId') postId:string){
        return {
            userId,postId
        }
    }
 // Body :- the data send by the client inside the request
@Post('register')
createAllUsers(@Body()body:any){
    return{
        name:body.name,
        email:body.email
    }
}
@Patch('update')
UpdateAllUsers(@Body()body:any){
    return{
        name:body.name,
        email:body.email
    }
}
@Delete('delete')
deleteAllUsers(@Body() body:any){
    return {
        name:body.name,
        email:body.email
    }
}

//query parameter

@Get()   // the route will be like /users?page=2&limit=10
findAllUsers(@Query('page') page:string,@Query('limit') limit:string){
return {
    message:'fetching user',
    page,limit
}
}

}
