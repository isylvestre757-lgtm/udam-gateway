import { Moment } from 'moment';
import { IPersonnePhysique } from 'app/shared/model/personne-physique.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';

export interface ICotisationPercueAvance {
  montant?: number;
  nbreMois?: number;
  dateDebut?: Moment;
  dateFin?: Moment;
  personnePhysique?: IPersonnePhysique;
  typeBeneficiaire?: ITypeBeneficiaire;
}

export class CotisationPercueAvance implements ICotisationPercueAvance {
  constructor(
    public montant?: number,
    public nbreMois?: number,
    public dateDebut?: Moment,
    public dateFin?: Moment,
    public personnePhysique?: IPersonnePhysique,
    public typeBeneficiaire?: ITypeBeneficiaire
  ) {}
}
