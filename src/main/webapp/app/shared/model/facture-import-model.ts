export interface IFactureImport {
  prestataire?: string | null;
  dateReception?: any | null;
  numeroFacture?: string | null;
  periodeFact?: string | null;
  montant?: number | null;
  nbPatient?: number | null;
  nbCasFacture?: number | null;
  montantCertifié?: string | null;
  montantPaye?: number | null;
  datePaiement?: any | null;
  observation?: string | null;
  typeBeneficiaire?: string | null;
  assureurId?: number;
  dateDebut?: any;
  dateFin?: any;
  structurId?: number;
  estGratuit?: boolean;
}

export class FactureIndivPdf implements IFactureImport {
  constructor(
    structure?: string | null,
    dateReception?: string | null,
    numeroFacture?: string | null,
    periodeFact?: string | null,
    montant?: number | null,
    nbPatient?: number | null,
    nbCasFacture?: number | null,
    montantCertifié?: number | null,
    montantPaye?: number | null,
    datePaiement?: number | null,
    observation?: string | null,
    estGratuit?: boolean
  ) {}
}
