import { Injectable, Inject } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'
import { UsersGateway } from '../../data/protocols'
import { AddUser, LoadUsers, LoadUserById, UpdateUser, DeleteUser } from '../../domain/usecases'

@Injectable()
export class UsersTcpGateway implements UsersGateway {
  constructor(@Inject('USERS_SERVICE') private readonly usersClient: ClientProxy) {}

  async add(user: AddUser.Params): Promise<AddUser.Result> {
    return await firstValueFrom(this.usersClient.send('add_user', user))
  }

  async load(): Promise<LoadUsers.Result> {
    return await firstValueFrom(this.usersClient.send('load_users', {}))
  }

  async loadById(id: string): Promise<LoadUserById.Result> {
    return await firstValueFrom(this.usersClient.send('load_user_by_id', { id }))
  }

  async update(id: string, user: UpdateUser.Params): Promise<UpdateUser.Result> {
    return await firstValueFrom(this.usersClient.send('update_user', { id, ...user }))
  }

  async delete(id: string): Promise<DeleteUser.Result> {
    return await firstValueFrom(this.usersClient.send('delete_user', { id }))
  }
}