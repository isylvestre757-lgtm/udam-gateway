import { Moment } from 'moment';

export interface IParrain {
  id?: number;
  code?: string;
  prenom?: string;
  nom?: string;
  typePersonne?: string;
  telephone?: string;
  formeJuridique?: string;
  secteurActivite?: string;
  email?: string;
  adresse?: string;
  dateInscription?: Moment;
}

export class Parrain implements IParrain {
  constructor(
    public id?: number,
    public code?: string,
    public prenom?: string,
    public nom?: string,
    public typePersonne?: string,
    public telephone?: string,
    public formeJuridique?: string,
    public secteurActivite?: string,
    public email?: string,
    public adresse?: string,
    public dateInscription?: Moment
  ) {}
}
