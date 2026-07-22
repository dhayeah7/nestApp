import { IsEnum, IsOptional } from 'class-validator';
import { SettingDataType } from '../../database/models/setting.model';

export class UpdateSettingDto {
  @IsEnum(SettingDataType)
  @IsOptional()
  dataType?: SettingDataType;

  @IsOptional()
  value?: string | number | boolean;
}
