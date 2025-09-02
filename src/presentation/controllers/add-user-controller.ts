import { Controller, HttpRequest, HttpResponse } from '../protocols'
import { badRequest, created, serverError } from '../helpers'
import { AddUser } from '../../domain/usecases'

export class AddUserController implements Controller {
  constructor(private readonly addUser: AddUser) {}

  async handle(httpRequest: HttpRequest): Promise<HttpResponse> {
    try {
      const { nome, email, rua, numero, bairro, complemento, cidade, estado, cep, status } = httpRequest.body
      
      if (!nome || !email || !rua || !numero || !bairro || !cidade || !estado || !cep || !status) {
        return badRequest(new Error('Missing required fields'))
      }

      const user = await this.addUser.add({
        nome,
        email,
        rua,
        numero,
        bairro,
        complemento: complemento || '',
        cidade,
        estado,
        cep,
        status,
        is_deleted: false
      })

      return created(user)
    } catch (error) {
      return serverError(error)
    }
  }
}