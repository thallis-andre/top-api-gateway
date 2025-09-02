import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { FinanceController } from '../controllers/finance.controller'
import { FinanceTcpGateway } from '../infra/gateways/finance-tcp-gateway'

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'FINANCE_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.FINANCE_SERVICE_HOST || 'localhost',
          port: parseInt(process.env.FINANCE_SERVICE_PORT) || 3002
        }
      }
    ])
  ],
  controllers: [FinanceController],
  providers: [
    FinanceTcpGateway,
    {
      provide: 'FINANCE_GATEWAY',
      useClass: FinanceTcpGateway
    }
  ]
})
export class FinanceModule {}