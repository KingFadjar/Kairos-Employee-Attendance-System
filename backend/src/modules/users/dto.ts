
import { IsOptional, IsString } from 'class-validator';
export class UpdateProfileDto {
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() photoUrl?: string;
  @IsOptional() @IsString() password?: string;
}
export class CreateUserDto {
  @IsString() email: string;
  @IsString() name: string;
  @IsString() position: string;
  @IsString() password: string;
  @IsOptional() @IsString() phone?: string;
}
export class UpdateUserDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() position?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() password?: string;
  @IsOptional() @IsString() role?: string;
  @IsOptional() @IsString() photoUrl?: string;
}
