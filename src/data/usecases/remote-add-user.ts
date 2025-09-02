import { AddUser } from '../../domain/usecases'
import { UsersGateway } from '../protocols'

export class RemoteAddUser implements AddUser {
  constructor(private readonly usersGateway: UsersGateway) {}

  async add(user: AddUser.Params): Promise<AddUser.Result> {
    return await this.usersGateway.add(user)
  }
}