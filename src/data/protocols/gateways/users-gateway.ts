import { AddUser, LoadUsers, LoadUserById, UpdateUser, DeleteUser } from '../../../domain/usecases'

export interface UsersGateway extends AddUser, LoadUsers, LoadUserById, UpdateUser, DeleteUser {}