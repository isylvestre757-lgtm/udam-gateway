export interface IRapport {
  id?: number;
}

export class Rapport implements IRapport {
  constructor(public id?: number) {}
}

export function getRapportIdentifier(rapport: IRapport): number | undefined {
  return rapport.id;
}
