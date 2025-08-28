export interface IIndicateur {
  nbFactIndiv?: number;
  mtnFactTotal?: number;
  mtnMoyenFact?: number;
  nbTotalPatient?: number;
  nbMoyenPatient?: number;
  nbFactPatient?: number;
  nbFactEnvoye?: number;
  nbfactTraitement?: number;
  nbFactRegle?: number;
}

export class Indicateur implements IIndicateur {
  constructor(
    public nbFactIndiv?: number,
    public mtnFactTotal?: number,
    public mtnMoyenFact?: number,
    public nbTotalPatient?: number,
    public nbMoyenPatient?: number,
    public nbFactPatient?: number,
    public nbFactEnvoye?: number,
    public nbfactTraitement?: number,
    public nbFactRegle?: number
  ) {}
}
