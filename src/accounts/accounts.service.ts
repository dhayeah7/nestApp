import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UniqueConstraintError } from 'sequelize';
import { Account } from '../database/models/account.model';
import { CreateAccountDto } from './dto/create-account.dto';

@Injectable()
export class AccountsService {
  constructor(
    @InjectModel(Account)
    private readonly accountModel: typeof Account,
  ) {}

  async create(dto: CreateAccountDto): Promise<Account> {
    try {
      return await this.accountModel.create({ name: dto.name });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException(
          `An account named "${dto.name}" already exists`,
        );
      }
      throw error;
    }
  }
}
