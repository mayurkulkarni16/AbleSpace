import { IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

export class CreateActivityDto {
  @IsString()
  @MinLength(1)
  @MaxLength(500)
  message!: string;

  @IsOptional()
  @IsUUID()
  actorId?: string;
}
