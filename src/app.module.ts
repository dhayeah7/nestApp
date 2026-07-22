import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { join } from 'path';
import { AccountsModule } from './accounts/accounts.module';
import { SettingsModule } from './settings/settings.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'sqlite',
      storage: join(process.cwd(), 'database.sqlite'),
      autoLoadModels: true,
      synchronize: false,
    }),
    AccountsModule,
    SettingsModule,
  ],
})
export class AppModule {}
