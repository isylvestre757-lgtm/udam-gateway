export interface IMotifAnnulationOperation {
  id?: number;
  code?: string;
  libelle?: string;
}

export class MotifAnnulationOperation implements IMotifAnnulationOperation {
  constructor(public id?: number, public code?: string, public libelle?: string) {}
}
