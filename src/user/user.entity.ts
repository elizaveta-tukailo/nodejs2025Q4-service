import { Exclude } from 'class-transformer';
import { ERROR_MESSAGE } from 'src/helpers/constant';
import { IsInt, IsNotEmpty, IsString, IsUUID, Min } from 'class-validator';

export class User {
  @IsUUID(4)
  id: string;

  @IsString()
  @IsNotEmpty({ message: ERROR_MESSAGE.INVALID_USER_DATA })
  login: string;

  @IsString()
  @IsNotEmpty({ message: ERROR_MESSAGE.INVALID_USER_DATA })
  @Exclude()
  password: string;

  @IsInt()
  createdAt: number;

  @IsInt()
  updatedAt: number;

  @IsInt()
  @Min(1)
  version: number;
}
