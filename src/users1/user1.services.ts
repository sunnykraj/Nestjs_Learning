import { ConflictException, HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { User1DTO } from "./user1.dto.js";


@Injectable()
export class User1Sevices{
    //in place of database we store the data in the array 
      private users:User1DTO[]=[]

      createUser(body:User1DTO){
          const existingUser = this.users.find(
            user=> user.email===body.email
          )
         if(existingUser){
            throw new HttpException('user already exists',HttpStatus.CONFLICT)
         }
         this.users.push(body)
        return{
            message:"user is registered successfully",
            user:body
        }
    }
    getUser(){
        return this.users
    }
    
    updateUser(email:string,body:User1DTO){
        const user=this.users.find(
            user=>user.email===email
        )
        if(!user){
            throw new NotFoundException('user not found')
        }
        Object.assign(user,body)
        return{
            message:"user information is update successfully",
            user
        }
    }
    deleteUser(email:string){
            const index= this.users.findIndex(
                user => user.email===email
            )
           if(index == -1){
            throw new NotFoundException("user not found")
           }
           this.users.splice(index,1)
        return{
            message:"user is deleted from the database",
        
        }
    }
}