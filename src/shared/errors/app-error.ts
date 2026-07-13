export type AppErrorCode = 'CONFIGURATION_ERROR' | 'DOMAIN_ERROR' | 'UNKNOWN_ERROR'

export class AppError extends Error {
  constructor(
    message: string,
    readonly code: AppErrorCode,
    readonly cause?: unknown,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error
  if (error instanceof Error) return new AppError(error.message, 'UNKNOWN_ERROR', error)
  return new AppError('Ocorreu um erro inesperado.', 'UNKNOWN_ERROR', error)
}
