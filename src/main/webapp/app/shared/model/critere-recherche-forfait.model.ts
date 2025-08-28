export interface ICritereRechercheForfait {
  forfaitIds?: number[];
}

export class CritereRechercheForfait implements ICritereRechercheForfait {
  constructor(public forfaitIds?: number[]) {}
}
