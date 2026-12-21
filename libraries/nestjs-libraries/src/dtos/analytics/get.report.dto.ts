import { IsIn, IsNumberString, IsOptional, Matches } from 'class-validator';

export class GetReportDto {
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  since: string;

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  until: string;

  @IsOptional()
  @Matches(/^-?\d{1,3}$/)
  utcOffset?: string;

  @IsOptional()
  @IsIn(['true', 'false'])
  daily?: string;

  @IsOptional()
  @IsNumberString()
  cursor?: string;
}
