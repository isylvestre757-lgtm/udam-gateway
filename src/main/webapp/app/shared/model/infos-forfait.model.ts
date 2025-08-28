import * as dayjs from 'dayjs';
import { IForfaitMedicament } from 'app/entities/forfait/forfait-medicament.model';
import { IInfosForfaitMedicament } from 'app/entities/forfait/infos-forfait-medicament.model';
import { IForfaitPrestation } from 'app/entities/forfait/forfait-prestation.model';
import { IInfosForfaitPrestation } from 'app/entities/forfait/infos-forfait-prestation.model';

export interface IInfosForfait {
  id?: number;
  code?: string | null;
  libelle?: string | null;
  ticketModerateur?: number | null;
  montant?: number | null;
  tiersPayant?: number | null;
  taux?: number | null;
  etat?: boolean | null;
  statut?: boolean | null;
  structureId?: number;
  isChecked?: boolean;
  typeStructureId?: number;
  userInsert?: number | null;
  dateInsert?: dayjs.Dayjs | null;
  userUpdateId?: number | null;
  dateUpdate?: dayjs.Dayjs | null;
  medicamentsChoisis?: IForfaitMedicament[];
  infosForfaitMedicament?: IInfosForfaitMedicament[];
  prestationsChoisis?: IForfaitPrestation[];
  infosForfaitPrestation?: IInfosForfaitPrestation[];
}

export class InfosForfait implements IInfosForfait {
  constructor(
    public id?: number,
    public code?: string | null,
    public libelle?: string | null,
    public montant?: number | null,
    public ticketModerateur?: number | null,
    public tiersPayant?: number | null,
    public taux?: number | null,
    public etat?: boolean | null,
    public statut?: boolean | null,
    public structureId?: number,
    public isChecked?: boolean,
    public typeStructureId?: number,
    public userInsert?: number | null,
    public dateInsert?: dayjs.Dayjs | null,
    public userUpdateId?: number | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public medicamentsChoisis?: IForfaitMedicament[],
    public infosForfaitMedicament?: IInfosForfaitMedicament[],
    public prestationsChoisis?: IForfaitPrestation[],
    public infosForfaitPrestation?: IInfosForfaitPrestation[]
  ) {
    this.etat = this.etat ?? false;
    this.statut = this.statut ?? false;
  }
}
