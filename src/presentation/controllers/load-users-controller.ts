import { Controller, HttpRequest, HttpResponse } from '../protocols'
import { ok, serverError } from '../helpers'
import { LoadUsers } from '../../domain/usecases'

export class LoadUsersController implements Controller {
  constructor(private readonly loadUsers: LoadUsers) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const users = await this.loadUsers.load()
      return ok(users)
    } catch (error) {
      return serverError(error)
    }
  }
}