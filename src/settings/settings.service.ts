import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Setting, SettingDataType } from '../database/models/setting.model';
import { CreateSettingDto } from './dto/create-setting.dto';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Setting)
    private readonly settingModel: typeof Setting,
  ) {}

  async create(dto: CreateSettingDto): Promise<Setting> {
    return this.settingModel.create({
      name: dto.name,
      dataType: dto.dataType,
      accountId: dto.accountId,
      value: this.serializeValue(dto.dataType, dto.value),
    });
  }

  async update(id: number, dto: UpdateSettingDto): Promise<Setting> {
    const setting = await this.findOrFail(id);

    const dataType = dto.dataType ?? setting.dataType;
    const rawValue = dto.value !== undefined ? dto.value : setting.value;

    setting.dataType = dataType;
    setting.value = this.serializeValue(dataType, rawValue);
    return setting.save();
  }

  async remove(id: number): Promise<void> {
    const setting = await this.findOrFail(id);
    await setting.destroy();
  }

  private async findOrFail(id: number): Promise<Setting> {
    const setting = await this.settingModel.findByPk(id);
    if (!setting) {
      throw new NotFoundException(`Setting ${id} not found`);
    }
    return setting;
  }

  private serializeValue(dataType: SettingDataType, value: unknown): string {
    switch (dataType) {
      case SettingDataType.STRING: {
        if (typeof value !== 'string') {
          throw new BadRequestException(
            'value must be a string when dataType is "string"',
          );
        }
        return value;
      }

      case SettingDataType.NUMBER: {
        if (typeof value === 'boolean' || value === '' || value === null) {
          throw new BadRequestException(
            'value must be a number when dataType is "number"',
          );
        }
        const num = typeof value === 'number' ? value : Number(value);
        if (Number.isNaN(num)) {
          throw new BadRequestException(
            'value must be a number when dataType is "number"',
          );
        }
        return String(num);
      }

      case SettingDataType.BOOLEAN: {
        if (typeof value === 'boolean') {
          return String(value);
        }
        if (value === 'true' || value === 'false') {
          return value;
        }
        throw new BadRequestException(
          'value must be a boolean when dataType is "boolean"',
        );
      }

      case SettingDataType.JSON: {
        try {
          const parsed: unknown =
            typeof value === 'string' ? (JSON.parse(value) as unknown) : value;
          return JSON.stringify(parsed);
        } catch {
          throw new BadRequestException(
            'value must be valid JSON when dataType is "json"',
          );
        }
      }
    }
  }
}
