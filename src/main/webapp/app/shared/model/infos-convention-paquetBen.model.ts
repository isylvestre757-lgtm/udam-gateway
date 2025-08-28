import { IConvention } from 'app/entities/convention/convention.model';

export interface IInfosConventionPaquetBen {
  id?: number;
  code?: string;
  libelle?: string;
  etat?: boolean;
  montant?: number;
  statut?: number;
  taux?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
  isChecked?: boolean | null;
  convention?: IConvention | null;
  idPs?: number;
  idTB?: number;
  libelleTypeBenef?: string;
  paquetBenId?: number;
}

export class InfosConventionPaquetBen implements IInfosConventionPaquetBen {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public etat?: boolean,
    public montant?: number,
    public statut?: number,
    public taux?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public isChecked?: boolean | null,
    public convention?: IConvention | null,
    public idPs?: number,
    public idTB?: number,
    public libelleTypeBenef?: string,
    public paquetBenId?: number
  ) {}
}
