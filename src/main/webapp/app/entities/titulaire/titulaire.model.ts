import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface ITitulaire {
  id?: number;
  nom?: string | null;
  prenom?: string | null;
  adresse?: string | null;
  telephone?: string | null;
}

export class Titulaire implements ITitulaire {
  constructor(public id?: number, public nom?: string | null, public prenom?: string | null) {}
}

export function getTitulaireIdentifier(titulaire: ITitulaire): number | undefined {
  return titulaire.id;
}
