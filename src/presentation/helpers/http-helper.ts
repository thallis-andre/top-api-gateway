import { HttpResponse } from '../protocols'

export const ok = (data: any): HttpResponse => ({
  statusCode: 200,
  body: data
})

export const created = (data: any): HttpResponse => ({
  statusCode: 201,
  body: data
})

export const noContent = (): HttpResponse => ({
  statusCode: 204,
  body: null
})

export const badRequest = (error: Error): HttpResponse => ({
  statusCode: 400,
  body: error.message
})

export const unauthorized = (): HttpResponse => ({
  statusCode: 401,
  body: 'Unauthorized'
})

export const forbidden = (): HttpResponse => ({
  statusCode: 403,
  body: 'Access denied'
})

export const notFound = (): HttpResponse => ({
  statusCode: 404,
  body: 'Not found'
})

export const serverError = (error: Error): HttpResponse => ({
  statusCode: 500,
  body: 'Internal server error'
})