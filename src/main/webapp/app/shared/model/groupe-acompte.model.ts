import { IGroupe } from 'app/entities/groupe/groupe.model';

export interface IGroupeAcompte {
  groupe?: IGroupe;
  montant?: number;
}

export class GroupeAcompte implements IGroupeAcompte {
  constructor(public groupe?: IGroupe, public montant?: number) {}
}
