import { IErreurImportation } from './erreur-importation';

export interface IStatistiqueImportation {
  nbreligneTotal?: number;
  nbreLigneImporte?: number;
  nbreLigneEchec?: number;
  erreurs?: IErreurImportation[];
}

export class StatistiqueImportation implements IStatistiqueImportation {
  constructor(
    public nbreligneTotal?: number,
    public nbreLigneImporte?: number,
    public nbreLigneEchec?: number,
    public erreurs?: IErreurImportation[]
  ) {}
}
