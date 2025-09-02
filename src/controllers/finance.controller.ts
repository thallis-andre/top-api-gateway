import { Controller, Get, Post, Body, Query, Inject } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'
import { FinanceModel } from '../domain/models'

@Controller('finance')
export class FinanceController {
  constructor(@Inject('FINANCE_SERVICE') private readonly financeClient: ClientProxy) {}

  @Post()
  async create(@Body() financeData: any): Promise<FinanceModel> {
    return await firstValueFrom(this.financeClient.send('add_finance', financeData))
  }

  @Get()
  async findAll(@Query('userId') userId?: string): Promise<FinanceModel[]> {
    return await firstValueFrom(this.financeClient.send('load_finances', { userId }))
  }
}