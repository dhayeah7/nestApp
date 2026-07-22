import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'accounts',
  timestamps: true,
  paranoid: true,
  underscored: true,
})
export class Account extends Model {
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare name: string;
}
