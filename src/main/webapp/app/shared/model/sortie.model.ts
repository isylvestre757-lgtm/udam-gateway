import { Moment } from 'moment';
import { IProduit } from 'app/shared/model/produit.model';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';

export interface ISortie {
  id?: number;
  dateSortie?: Moment;
  userInsert?: number;
  motifSortie?: string;
  structureId?: number;
  quantite?: number;
  produit?: IProduit;
  detailEntree?: IDetailEntree;
}

export class Sortie implements ISortie {
  constructor(
    public id?: number,
    public dateSortie?: Moment,
    public userInsert?: number,
    public motifSortie?: string,
    public structureId?: number,
    public quantite?: number,
    public produit?: IProduit,
    public detailEntree?: IDetailEntree
  ) {}
}
