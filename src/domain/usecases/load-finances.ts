import { FinanceModel } from '../models'

export interface LoadFinances {
  load: (userId?: string) => Promise<LoadFinances.Result>
}

export namespace LoadFinances {
  export type Result = FinanceModel[]
}