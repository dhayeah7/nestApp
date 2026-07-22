import { Column, DataType, Model, Table } from 'sequelize-typescript';

export enum SettingDataType {
  STRING = 'string',
  NUMBER = 'number',
  BOOLEAN = 'boolean',
  JSON = 'json',
}

@Table({
  tableName: 'settings',
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Setting extends Model {
  @Column({ type: DataType.STRING, allowNull: false })
  declare name: string;

  @Column({
    type: DataType.ENUM(...Object.values(SettingDataType)),
    allowNull: false,
  })
  declare dataType: SettingDataType;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare accountId: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare value: string;
}
