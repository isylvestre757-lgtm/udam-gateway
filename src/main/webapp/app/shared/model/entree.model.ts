import { Moment } from 'moment';
import { IProduit } from 'app/shared/model/produit.model';
import { IDetailEntree } from './detail-entree.model';

export interface IEntree {
  id?: number;
  dateEntree?: Moment;
  dateBLivraison?: Moment;
  quantite?: number;
  referenceBLivraison?: string;
  structureId?: number;
  insertUserId?: number;
  userUpdateId?: number;
  produit?: IProduit;
  referenceDebut?: string;
  referencceFin?: string;
  detailsEntreeDTO?: IDetailEntree[];
}

export class Entree implements IEntree {
  constructor(
    public id?: number,
    public dateEntree?: Moment,
    public dateBLivraison?: Moment,
    public quantite?: number,
    public referenceBLivraison?: string,
    public structureId?: number,
    public insertUserId?: number,
    public userUpdateId?: number,
    public produit?: IProduit,
    public referenceDebut?: string,
    public referencceFin?: string,
    public detailsEntreeDTO?: IDetailEntree[]
  ) {}
}
