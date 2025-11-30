import { IsNotEmpty, IsString } from 'class-validator';
import { ERROR_MESSAGE } from 'src/helpers/constant';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: ERROR_MESSAGE.INVALID_USER_DATA })
  login: string;

  @IsString()
  @IsNotEmpty({ message: ERROR_MESSAGE.INVALID_USER_DATA })
  password: string;
}
