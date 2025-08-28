export interface IForfait {
  id?: number;
  code?: string;
  libelle?: string;
  etat?: boolean;
  montant?: number;
  statut?: number;
  taux?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
  isChecked?: boolean;
}

export class Forfait implements IForfait {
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
    public isChecked?: boolean
  ) {}
}
