import { LoadUsers } from '../../domain/usecases'
import { UsersGateway } from '../protocols'

export class RemoteLoadUsers implements LoadUsers {
  constructor(private readonly usersGateway: UsersGateway) {}

  async load(): Promise<LoadUsers.Result> {
    return await this.usersGateway.load()
  }
}