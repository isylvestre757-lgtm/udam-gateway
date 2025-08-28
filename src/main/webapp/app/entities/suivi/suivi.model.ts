export interface ISuivi {
  id?: number;
}

export class Suivi implements ISuivi {
  constructor(public id?: number) {}
}

export function getSuiviIdentifier(suivi: ISuivi): number | undefined {
  return suivi.id;
}
