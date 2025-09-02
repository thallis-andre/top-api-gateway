import { UserModel } from '../models'

export interface LoadUserById {
  loadById: (id: string) => Promise<LoadUserById.Result>
}

export namespace LoadUserById {
  export type Result = UserModel | null
}