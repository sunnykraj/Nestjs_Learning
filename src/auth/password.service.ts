

import { Injectable } from "@nestjs/common";
import * as argon2 from 'argon2';
import { promises } from "dns";

Injectable()
export class PasswordService{
    async hashPassword(password:string): Promise<string>{
      return await argon2.hash(password,{type:argon2.argon2id})
    }
    async verifyHash(hash:string,password:string): Promise<boolean>{
        return await argon2.verify(hash,password)
    }
}