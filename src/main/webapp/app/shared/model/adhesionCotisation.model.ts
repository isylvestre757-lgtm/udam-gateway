export interface IAdhesionCotisation {
  idadhesion?: number;
  idCotisation?: number;
  dateDebut?: String;
  dateFin?: String;
}

export class AdhesionCotisation implements IAdhesionCotisation {
  constructor(public idadhesion?: number, public idCotisation?: number, public dateDebut?: String, public dateFin?: String) {}
}
