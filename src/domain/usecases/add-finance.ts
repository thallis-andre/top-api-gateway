import { FinanceModel } from '../models'

export interface AddFinance {
  add: (finance: AddFinance.Params) => Promise<AddFinance.Result>
}

export namespace AddFinance {
  export type Params = Omit<FinanceModel, 'id' | 'created' | 'updated' | 'deleted'>
  export type Result = FinanceModel | null
}