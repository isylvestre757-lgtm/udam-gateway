export interface IUserTab {
  prenom?: string;
  nom?: string;
  login?: string;
  last_connexion?: Date;
  structure?: string;
  actif?: boolean;
  idUser?: number;
  role?: string;
  dateFirstConnexion?: Date;
  dateCreation?: Date;
  personneId?: number;
}

export class UserTab implements IUserTab {
  constructor(
    public prenom?: string,
    public nom?: string,
    public login?: string,
    public last_connexion?: Date,
    public structure?: string,
    public actif?: boolean,
    public idUser?: number,
    public personneId?: number,
    public role?: string,
    public dateFirstConnexion?: Date,
    public dateCreation?: Date
  ) {}
}
