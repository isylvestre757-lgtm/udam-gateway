import { ICategorie } from 'app/shared/model/categorie.model';

export interface IProduit {
  id?: number;
  estIdentifiable?: boolean;
  libelle?: string;
  categorie?: ICategorie;
}

export class Produit implements IProduit {
  constructor(public id?: number, public estIdentifiable?: boolean, public libelle?: string, public categorie?: ICategorie) {
    this.estIdentifiable = this.estIdentifiable || false;
  }
}
