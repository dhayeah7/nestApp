import { IsEnum, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { SettingDataType } from '../../database/models/setting.model';

export class CreateSettingDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(SettingDataType)
  dataType: SettingDataType;

  @IsInt()
  accountId: number;

  @IsNotEmpty()
  value: string | number | boolean;
}
