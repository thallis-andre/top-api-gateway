import { UserModel } from '../models'

export interface LoadUsers {
  load: () => Promise<LoadUsers.Result>
}

export namespace LoadUsers {
  export type Result = UserModel[]
}