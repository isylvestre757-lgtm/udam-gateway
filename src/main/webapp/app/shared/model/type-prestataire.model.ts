import { ITableValeur } from 'app/shared/model/table-valeur.model';

export interface ITypePrestataire {
  id?: number;
  code?: string;
  libelle?: string;
  tableValeur?: ITableValeur;
}

export class TypePrestataire implements ITypePrestataire {
  constructor(public id?: number, public code?: string, public libelle?: string, public tableValeur?: ITableValeur) {}
}
