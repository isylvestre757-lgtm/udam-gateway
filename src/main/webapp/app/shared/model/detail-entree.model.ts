import { IEntree } from 'app/shared/model/entree.model';
import { ISortie } from './sortie.model';

export interface IDetailEntree {
  id?: number;
  numeroEntree?: string;
  reference?: string;
  etat?: string;
  motifDetailSortie?: string;
  entree?: IEntree;
  sortie?: ISortie;
}

export class DetailEntree implements IDetailEntree {
  constructor(
    public id?: number,
    public numeroEntree?: string,
    public reference?: string,
    public etat?: string,
    public motifDetailSortie?: string,
    public entree?: IEntree,
    public sortie?: ISortie
  ) {}
}
