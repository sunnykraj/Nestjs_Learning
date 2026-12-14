import { Injectable } from "@nestjs/common";
import { User1DTO } from "./user.dto.js";

@Injectable()
export class User1Sevices{

    getUser(id:string){
        return{
           message:"user is found",
           id
        }
    }
    createUser(body:User1DTO){
        return{
            message:"user is registered successfully",
            user:body
        }
    }
    updateUser(body:User1DTO){
        return{
            message:"user information is update successfully",
            user:body
        }
    }
    deleteUser(body:User1DTO){
        return{
            message:"user is deleted from the database",
            user:body
        }
    }
}