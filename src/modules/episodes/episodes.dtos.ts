import { Type } from 'class-transformer';
import { IsBoolean, IsDate, IsOptional, IsString } from 'class-validator';

export class CreateEpisodeDto {
  @IsString()
  name: string;

  @IsBoolean()
  @IsOptional()
  isFeatured: boolean;

  @IsDate()
  @Type(() => Date)
  publishedAt: Date;
}
