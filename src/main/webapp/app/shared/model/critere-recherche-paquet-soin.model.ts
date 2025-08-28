export interface ICritereRecherchePaquetSoin {
  paquetSoinIds?: number[];
}

export class CritereRecherchePaquetSoin implements ICritereRecherchePaquetSoin {
  constructor(public paquetSoinIds?: number[]) {}
}
