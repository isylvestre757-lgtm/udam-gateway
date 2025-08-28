export interface ITableTypeValeur {
  id?: number;
  code?: string;
  libelle?: string;
}

export class TableTypeValeur implements ITableTypeValeur {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
