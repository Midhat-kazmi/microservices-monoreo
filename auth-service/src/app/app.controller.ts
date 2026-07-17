import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  @MessagePattern({ cmd: 'validate_user' })
  handleUserValidation(@Payload() data: any) {
    console.log('Auth service received data:', data);

    if (data.userId === 1) {
      return {
        status: 'success',
        user: {
          id: 1,
          name: 'Midhat',
        },
      };
    }

    return {
      status: 'error',
      message: 'User not found',
    };
  }
}