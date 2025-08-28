import { IAdhesion } from 'app/entities/adhesion/adhesion.model';

export interface IAdhesionAcompte {
  adhesion?: IAdhesion;
  montant?: number;
}

export class AdhesionAcompte implements IAdhesionAcompte {
  constructor(public adhesion: IAdhesion, public montant?: number) {}
}
