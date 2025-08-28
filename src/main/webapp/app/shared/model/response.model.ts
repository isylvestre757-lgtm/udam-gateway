export interface IResponse {
  msg?: string;
  status?: boolean;
  data?: any;
}

export class Response implements IResponse {
  constructor(public msg?: string, public status?: boolean, public data?: any) {}
}
