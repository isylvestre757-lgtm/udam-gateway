import { IVisite } from 'app/entities/visite/visite.model';

export interface IDetailVisite {
  id?: number;
  visite?: IVisite | null;
}

export class DetailVisite implements IDetailVisite {
  constructor(public id?: number, public visite?: IVisite | null) {}
}

export function getDetailVisiteIdentifier(detailVisite: IDetailVisite): number | undefined {
  return detailVisite.id;
}
