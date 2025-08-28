export interface ICritereRecherchePaquetSoinService {
  paquetSoinServiceIds?: number[];
}

export class CritereRecherchePaquetSoinService implements ICritereRecherchePaquetSoinService {
  constructor(public paquetSoinServiceIds?: number[]) {}
}
