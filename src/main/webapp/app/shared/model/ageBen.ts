export interface IAgeBen {
  annee?: number;
  mois?: number;
  jour?: number;
}

export class AgeBen implements IAgeBen {
  constructor(public annee?: number, public mois?: number, public jour?: number) {
    //this.annee=annee;
  }
}
