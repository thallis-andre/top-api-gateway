import { AddFinance, LoadFinances } from '../../../domain/usecases'

export interface FinanceGateway extends AddFinance, LoadFinances {}