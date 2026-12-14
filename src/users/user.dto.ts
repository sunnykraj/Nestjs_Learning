import { IsString,IsEmail,Min,IsInt } from "class-validator";

export class User1DTO {
    @IsString()
    name: string;

    @IsInt()
    @Min(18)
    age: number;
    
    @IsEmail()
    email: string
}