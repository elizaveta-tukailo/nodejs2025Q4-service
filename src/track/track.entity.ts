import { ERROR_MESSAGE } from 'src/helpers/constant';

import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from 'class-validator';

export class Track {
  @IsUUID(4)
  id: string;

  @IsString()
  @IsNotEmpty({ message: ERROR_MESSAGE.INVALID_TRACK_DATA })
  name: string;

  @IsUUID(4)
  @IsOptional()
  artistId?: string | null = null;

  @IsUUID(4)
  @IsOptional()
  albumId?: string | null = null;

  @IsInt()
  @IsPositive()
  @IsNotEmpty({ message: ERROR_MESSAGE.INVALID_TRACK_DATA })
  duration: number;
}
