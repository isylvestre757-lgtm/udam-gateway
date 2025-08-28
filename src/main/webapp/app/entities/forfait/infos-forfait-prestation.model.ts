import { IPrestation } from './prestation.model';
import { IForfait } from './forfait.model';
export interface IInfosForfaitPrestation {
  id?: number;
  forfait?: IForfait | null;
  prestation?: IPrestation | null;
  libelle?: string | null;
  isChecked?: Boolean;
}

export class InfosForfaitPrestation implements IInfosForfaitPrestation {
  constructor(
    public id?: number,
    public forfait?: IForfait,
    public prestationId?: number,
    public libelle?: string | null,
    public isChecked?: Boolean
  ) {}
}
export function getInfosForfaitPrestation(infosForfaitPrestation: IInfosForfaitPrestation): number | undefined {
  return infosForfaitPrestation.id;
}
