import { ClientsModule, Transport } from '@nestjs/microservices'
import { UsersTcpGateway } from '../../../infra/gateways'

export const usersGatewayFactory = {
  provide: 'USERS_GATEWAY',
  useFactory: (usersClient) => new UsersTcpGateway(usersClient),
  inject: ['USERS_SERVICE']
}

export const usersClientConfig = ClientsModule.register([
  {
    name: 'USERS_SERVICE',
    transport: Transport.TCP,
    options: {
      host: process.env.USERS_SERVICE_HOST || 'localhost',
      port: parseInt(process.env.USERS_SERVICE_PORT) || 3001
    }
  }
])