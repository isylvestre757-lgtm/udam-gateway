export interface ICritereRechercheMedicament {
  medicamentIds?: number[];
}

export class ICritereRechercheMedicament implements ICritereRechercheMedicament {
  constructor(public medicamentIds?: number[]) {}
}
