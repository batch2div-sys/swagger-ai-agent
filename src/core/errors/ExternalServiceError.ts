import { AppError } from './AppError';

export class ExternalServiceError extends AppError {
  constructor(message: string, statusCode: number = 502) {
    super(message, statusCode, true);
    Object.setPrototypeOf(this, ExternalServiceError.prototype);
  }
}
