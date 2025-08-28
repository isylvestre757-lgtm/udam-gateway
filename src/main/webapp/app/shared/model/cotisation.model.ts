import { Moment } from 'moment';
import { IPersonnePhysique } from 'app/shared/model/personne-physique.model';

export interface ICotisation {
  id?: number;
  montant?: number;
  dateDebut?: Moment;
  dateFin?: Moment;
  personnePhysique?: IPersonnePhysique;
  userInsert?: number;
  dateCreation?: Moment;
}

export class Cotisation implements ICotisation {
  constructor(
    public id?: number,
    public montant?: number,
    public dateDebut?: Moment,
    public dateFin?: Moment,
    public personnePhysique?: IPersonnePhysique,
    public userInsert?: number,
    public dateCreation?: Moment
  ) {}
}
