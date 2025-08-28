export interface IReferencesProduit {
  prestationId?: number;
  produitId?: number;
  references?: string[][];
}

export class ReferencesProduit implements IReferencesProduit {
  constructor(public produitId?: number, public references?: string[][]) {}
}
