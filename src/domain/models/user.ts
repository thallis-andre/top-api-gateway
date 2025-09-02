export type UserModel = {
  id?: string
  nome: string
  email: string
  rua: string
  numero: string
  bairro: string
  complemento: string
  cidade: string
  estado: string
  cep: string
  status: UserStatus
  is_deleted: boolean
  created?: Date
  updated?: Date
  deleted?: Date
}

export enum UserStatus {
  ATIVO = 'ativo',
  INATIVO = 'inativo'
}