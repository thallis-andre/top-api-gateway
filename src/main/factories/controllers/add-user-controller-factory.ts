import { AddUserController } from '../../../presentation/controllers'
import { RemoteAddUser } from '../../../data/usecases'

export const makeAddUserController = (usersGateway: any): AddUserController => {
  const remoteAddUser = new RemoteAddUser(usersGateway)
  return new AddUserController(remoteAddUser)
}