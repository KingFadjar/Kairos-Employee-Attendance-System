
import { IsIn, IsOptional, IsString } from 'class-validator';
export class MarkDto {
  @IsIn(['IN','OUT']) status: 'IN' | 'OUT';
}
export class SummaryQuery {
  @IsOptional() @IsString() from?: string; // YYYY-MM-DD
  @IsOptional() @IsString() to?: string;   // YYYY-MM-DD
  @IsOptional() @IsString() userId?: string; // admin filter
}
