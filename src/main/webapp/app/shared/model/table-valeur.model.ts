import { ITableTypeValeur } from './table-type-valeur.model';

export interface ITableValeur {
  id?: number;
  code?: string;
  libelle?: string;
  tableTypeValeur?: ITableTypeValeur;
}

export class TableValeur implements ITableValeur {
  constructor(public id?: number, public code?: string, public libelle?: string, public tableTypeValeur?: ITableTypeValeur) {}
}
