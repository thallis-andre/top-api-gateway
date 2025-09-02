import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { UsersController } from '../controllers/users.controller'
import { UsersTcpGateway } from '../infra/gateways/users-tcp-gateway'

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
      }
    ])
  ],
  controllers: [UsersController],
  providers: [
    UsersTcpGateway,
    {
      provide: 'USERS_GATEWAY',
      useClass: UsersTcpGateway
    }
  ]
})
export class UsersModule {}