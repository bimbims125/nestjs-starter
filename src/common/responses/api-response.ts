export class APIResponse<T> {
  constructor(
    public success: boolean,
    public message: string,
    public data: T,
  ) {}

  static success<T>(message: string, data: T): APIResponse<T> {
    return new APIResponse(true, message, data);
  }

  static error(message: string): APIResponse<null> {
    return new APIResponse(false, message, null);
  }
}
