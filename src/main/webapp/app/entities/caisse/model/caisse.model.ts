import { ICompte } from 'app/entities/compte/model/compte.model';
import { ITypeCaisse } from 'app/entities/type-caisse/model/type-caisse.model';

export interface ICaisse {
  id?: number;
  structureId?: number;
  numero?: number;
  denomination?: string;
  solde?: number;
  typeCaisse?: ITypeCaisse;
  compte?: ICompte;
}

export class Caisse implements ICaisse {
  constructor(
    public id?: number,
    public structureId?: number,
    public numero?: number,
    public denomination?: string,
    public solde?: number,
    public typeCaisse?: ITypeCaisse,
    public compte?: ICompte
  ) {}
}
