import { Body, Controller, HttpCode, HttpStatus, Post,Get} from '@nestjs/common';
import { JwtAuthGuard } from './jwt.auth.guard.js';
import { AuthService } from './auth.service.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../users1/auth.guard.js';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post('login')
    @HttpCode(HttpStatus.OK)
    login(@Body('email') email:string,
          @Body('password') password:string){
            console.log('we just in login body')
    return this.authService.login(email,password)
}
@Post('refresh')
@HttpCode(HttpStatus.OK)
refresh(@Body('refresh_token') refresh_token:string)
{
    return this.authService.refresh(refresh_token)
}
@Post('logout')
@HttpCode(HttpStatus.OK)
logOut(@Body('refresh_token') refresh_token:string){
    return this.authService.logout(refresh_token)
}
@Get('profile')
@UseGuards(AuthGuard)
getProfile(){
    return 'welcome to profile page'
}

}
