import { IsBoolean, IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ERROR_MESSAGE } from 'src/helpers/constant';

export class Artist {
  @IsUUID(4)
  id: string;

  @IsString()
  @IsNotEmpty({ message: ERROR_MESSAGE.ARTIST_INVALID_DATA })
  name: string;

  @IsBoolean()
  @IsNotEmpty({ message: ERROR_MESSAGE.ARTIST_INVALID_DATA })
  grammy: boolean;
}
