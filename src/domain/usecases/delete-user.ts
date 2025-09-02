export interface DeleteUser {
  delete: (id: string) => Promise<DeleteUser.Result>
}

export namespace DeleteUser {
  export type Result = boolean
}