export interface ICritereRecherchePrestation {
  prestationIds?: number[];
}

export class ICritereRecherchePrestation implements ICritereRecherchePrestation {
  constructor(public prestationIds?: number[]) {}
}
