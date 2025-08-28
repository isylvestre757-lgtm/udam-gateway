import * as dayjs from 'dayjs';
export const enum Sexe {
  HOMME = 'HOMME',
  FEMME = 'FEMME',
}

export interface IPersonne {
  id?: number;
  nom?: string;
  prenom?: string;
  sexe?: Sexe;
  telephone?: string;
  email?: string;
  cin?: string;
  matricule?: string;
  lieuNaissance?: string;
  dateNaissance?: dayjs.Dayjs;
  fonction?: string;
}

export class Personne implements IPersonne {
  constructor(
    public id?: number,
    public nom?: string,
    public prenom?: string,
    public sexe?: Sexe,
    public telephone?: string,
    public email?: string,
    public cin?: string,
    public matricule?: string,
    public lieuNaissance?: string,
    public dateNaissance?: dayjs.Dayjs,
    public fonction?: string
  ) {}
}
