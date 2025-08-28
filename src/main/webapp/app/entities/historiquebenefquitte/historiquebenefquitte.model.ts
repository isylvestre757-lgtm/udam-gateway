export interface IHistoriquebenefquitte {
  id?: number;
}

export class Historiquebenefquitte implements IHistoriquebenefquitte {
  constructor(public id?: number) {}
}

export function getHistoriquebenefquitteIdentifier(historiquebenefquitte: IHistoriquebenefquitte): number | undefined {
  return historiquebenefquitte.id;
}
