import { Moment } from 'moment';
import { IPrestataire } from 'app/shared/model/prestataire';
import { PrestationDTO } from './prestation.model';
import { ITypePrestataire } from './type-prestataire.model';

export interface ITarif {
  id?: number;
  tarifMin?: number;
  tarifMax?: number;
  estFixe?: boolean;
  estUnitaire?: boolean;
  userInsertId?: number;
  userUpdateId?: number;
  dateInsert?: Moment;
  dateLasteUpdate?: Moment;
  prestataire?: IPrestataire;
  prestation?: PrestationDTO;
  typePrestataire?: ITypePrestataire;
  tarif?: ITarif;
}

export class Tarif implements ITarif {
  constructor(
    public id?: number,
    public tarifMin?: number,
    public tarifMax?: number,
    public estFixe?: boolean,
    public estUnitaire?: boolean,
    public userInsertId?: number,
    public userUpdateId?: number,
    public dateInsert?: Moment,
    public dateLasteUpdate?: Moment,
    public prestataire?: IPrestataire,
    public prestation?: PrestationDTO,
    public typePrestataire?: ITypePrestataire,
    public tarif?: ITarif
  ) {
    this.estFixe = this.estFixe || false;
    this.estUnitaire = this.estUnitaire || false;
  }
}
