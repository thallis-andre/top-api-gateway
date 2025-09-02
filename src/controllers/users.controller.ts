import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'
import { UserModel } from '../domain/models'

@Controller('users')
export class UsersController {
  constructor(@Inject('USERS_SERVICE') private readonly usersClient: ClientProxy) {}

  @Post()
  async create(@Body() userData: any): Promise<UserModel> {
    return await firstValueFrom(this.usersClient.send('add_user', userData))
  }

  @Get()
  async findAll(): Promise<UserModel[]> {
    return await firstValueFrom(this.usersClient.send('load_users', {}))
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserModel> {
    return await firstValueFrom(this.usersClient.send('load_user_by_id', { id }))
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() userData: any): Promise<UserModel> {
    return await firstValueFrom(this.usersClient.send('update_user', { id, ...userData }))
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<boolean> {
    return await firstValueFrom(this.usersClient.send('delete_user', { id }))
  }
}