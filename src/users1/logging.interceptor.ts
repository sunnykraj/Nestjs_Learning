import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable,tap } from "rxjs";
import { finalize } from "rxjs";
import { Request, Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any>  {
        console.log('Before controller is executed')
        const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

        const startTime = Date.now()
      
        return next.handle().pipe(
        //     finalize(()=>{
        //         const executionTime = Date.now()-startTime
        //          console.log('Method:', request.method);
        // console.log('URL:', request.originalUrl);
        //         console.log(`Execution time: ${executionTime}ms`)
        //     })
        tap({next:()=>{console.log('Method:', request.method);
          console.log('URL:', request.originalUrl);
          console.log('Status Code:', response.statusCode);
          console.log('Execution Time:', Date.now() - startTime, 'ms');},
          error: (error) => {
          console.log('Method:', request.method);
          console.log('URL:', request.originalUrl);
          console.log('Status Code:', error.status ?? error.statusCode ?? 500);
          console.log('Execution Time:', Date.now() - startTime, 'ms');
        }
        }
        )
        )
    }
}