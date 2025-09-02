import { Injectable, Inject } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'
import { FinanceGateway } from '../../data/protocols'
import { AddFinance, LoadFinances } from '../../domain/usecases'

@Injectable()
export class FinanceTcpGateway implements FinanceGateway {
  constructor(@Inject('FINANCE_SERVICE') private readonly financeClient: ClientProxy) {}

  async add(finance: AddFinance.Params): Promise<AddFinance.Result> {
    return await firstValueFrom(this.financeClient.send('add_finance', finance))
  }

  async load(userId?: string): Promise<LoadFinances.Result> {
    return await firstValueFrom(this.financeClient.send('load_finances', { userId }))
  }
}