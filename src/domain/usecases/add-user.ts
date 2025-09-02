import { UserModel } from '../models'

export interface AddUser {
  add: (user: AddUser.Params) => Promise<AddUser.Result>
}

export namespace AddUser {
  export type Params = Omit<UserModel, 'id' | 'created' | 'updated' | 'deleted'>
  export type Result = UserModel | null
}