import { UserModel } from '../models'

export interface UpdateUser {
  update: (id: string, user: UpdateUser.Params) => Promise<UpdateUser.Result>
}

export namespace UpdateUser {
  export type Params = Partial<Omit<UserModel, 'id' | 'created' | 'updated' | 'deleted'>>
  export type Result = UserModel | null
}