export interface ICritereRechercheUnitePrestation {
  unitePrestationIds?: number[];
}

export class ICritereRechercheUnitePrestation implements ICritereRechercheUnitePrestation {
  constructor(public unitePrestationIds?: number[]) {}
}
