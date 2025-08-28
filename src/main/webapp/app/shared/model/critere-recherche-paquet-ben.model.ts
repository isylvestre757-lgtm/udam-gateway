export interface ICritereRecherchePaquetBen {
  paquetBenIds?: number[];
}

export class CritereRecherchePaquetBen implements ICritereRecherchePaquetBen {
  constructor(public paquetBenIds?: number[]) {}
}
