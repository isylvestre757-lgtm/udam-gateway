export interface IErreurImportation {
  ligne?: number;
  message?: string;
}

export class ErreurImportation implements IErreurImportation {
  constructor(public ligne?: number, public message?: string) {}
}
