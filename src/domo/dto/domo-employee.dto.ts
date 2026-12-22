import { IsString,IsNotEmpty,IsInt } from "class-validator";

export class domoEmployeeDto{

    @IsInt()
    id:number

    @IsString()
    @IsNotEmpty()
    name:string

    @IsNotEmpty()
    @IsString()
    department:string

}