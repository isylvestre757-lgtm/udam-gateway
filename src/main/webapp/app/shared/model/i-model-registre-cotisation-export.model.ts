import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface IModelRegistreCotisationToDownload {
  numeroOrdre?: any | null;
  nomAssure?: string | null;
  codeAssure?: string | null;
  typeAssure?: string | null;
  sexe?: string | null;
  dateCotisation?: any | null;
  montantVersé?: number | null;
  cotisationAcquise?: any | null;
  dateDebut?: string | null;
  dateFin?: string | null;
}
