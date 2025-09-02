import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { UsersModule } from './modules/users.module'
import { FinanceModule } from './modules/finance.module'

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USERS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.USERS_SERVICE_HOST || 'localhost',
          port: parseInt(process.env.USERS_SERVICE_PORT) || 3001
        }
      },
      {
        name: 'FINANCE_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.FINANCE_SERVICE_HOST || 'localhost',
          port: parseInt(process.env.FINANCE_SERVICE_PORT) || 3002
        }
      }
    ]),
    UsersModule,
    FinanceModule
  ]
})
export class AppModule {}