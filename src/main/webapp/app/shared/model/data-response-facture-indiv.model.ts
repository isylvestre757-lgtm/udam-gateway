import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

export interface IDataResponseFactureIndiv {
  facture: IFactureIndividuel;
  msg?: string;
}

export class DataResponseFactureIndiv implements IDataResponseFactureIndiv {
  constructor(public facture: IFactureIndividuel, public msg?: string) {}
}
