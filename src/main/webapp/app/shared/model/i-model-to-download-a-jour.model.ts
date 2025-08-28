import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface IModelToDownloadAJour {
  dateAdhesion?: any | null;
  code?: string | null;
  typeBeneficiaire?: string | null;
  adherent?: boolean | null;
  relation?: string | null;
  prenom?: string | null;
  nom?: string | null;
  sexe?: string | null;
  dateNaissance?: any | null;
  lieuNaissance?: string | null;
  region?: string | null;
  departement?: string | null;
  commune?: string | null;
  telephone?: string | null;
  typePiece?: string | null;
  numeroPiece?: string | null;
  aligner?: string | null;
  numRNU?: string | null;
  adresse?: string | null;
  etatCarte?: string | null;
  montantCotisation?: number;
  dateDebutc?: any | null;
  dateFinc?: any | null;
  periodeCorisation?: string | null;
  regionId?: number | null;
  departementId?: number | null;
}
