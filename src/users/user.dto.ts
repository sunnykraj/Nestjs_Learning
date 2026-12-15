import { IsString,IsEmail,Min,IsInt, IsOptional } from "class-validator";

export class User1DTO {
    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsInt()
    @Min(18)
    age?: number;
    
    @IsOptional()
    @IsEmail()
    email?: string
}