import { IPrestaBenef } from "./prestaBenef.model";


export interface IPalmaresTypeBenef{
    prestaBenef?: IPrestaBenef[];
    dateDebut?: string;
    dateFin?: string;
    idStructure?: number;
}

export class PalmaresTypeBenef implements IPalmaresTypeBenef {
    constructor(
      public prestaBenef?: IPrestaBenef[],
      public dateDebut?: string,
      public dateFin?: string,
      public idStructure?: number
    ) {}
}