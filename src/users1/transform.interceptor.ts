import { Injectable, NestInterceptor,ExecutionContext,CallHandler } from "@nestjs/common";
import { Observable } from "rxjs";
import { map } from "rxjs";


@Injectable()
export class TransformInterceptor implements NestInterceptor{
intercept(context: ExecutionContext, next: CallHandler): Observable<any>  {
    console.log('Interceptor executed')
    return next.handle().pipe(map((data)=>({success:true,message:'Request successful',data:data})))
}

}