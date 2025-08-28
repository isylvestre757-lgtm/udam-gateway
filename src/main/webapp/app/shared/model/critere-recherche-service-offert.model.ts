export interface ICritereRechercheServiceOffert {
  serviceOffertIds?: number[];
}

export class ICritereRechercheServiceOffert implements ICritereRechercheServiceOffert {
  constructor(public serviceOffertIds?: number[]) {}
}
