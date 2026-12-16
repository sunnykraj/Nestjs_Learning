import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";

  
import { Request, Response } from "express";



   @Catch()
   export default class GlobalExeceptionFilter implements ExceptionFilter{
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const request=ctx.getRequest<Request>();
        const response = ctx.getResponse<Response>();

        const status = exception instanceof HttpException?exception.getStatus():HttpStatus.INTERNAL_SERVER_ERROR
        const errorResponse = exception instanceof HttpException?exception.getResponse():'internal the server error'
        const message = typeof errorResponse === 'string' ? errorResponse : typeof errorResponse === 'object' && errorResponse !== null &&
            'message' in errorResponse? errorResponse.message : 'Internal server error';

            response.status(status).json({
                success:false,
                statusCode:status,
                message,
                path:request.originalUrl,
                timestamp: new Date().toISOString()
            })
    }
   }