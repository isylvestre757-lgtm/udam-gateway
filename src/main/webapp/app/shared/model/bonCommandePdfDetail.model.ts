export interface IBonCommandePDFDetail {
  dateEnregistrement?: string;
  heureEnregistrement?: string;
  userCreation?: string;
  numCommande?: string;
  nomParticipant?: string;
  matriculeParticipant?: string;
  nomEntreprise?: string;
  dateNaissParticipant?: string;
  lieuNaissParticipant?: string;
  adresseParticipant?: string;
  dateAdhesion?: string;
  nomBeneficiaire?: string;
  lienParente?: string;
  dateNaissBeneficiaire?: string;
  lieuNaissBeneficiaire?: string;
  codePrestataire?: string;
  libPrestataire?: string;
  telPrestataire?: string;
  adressPrestataire?: string;
  nomStructure?: string;
  adresseStructure?: string;
  telStructure?: string;
  mailStructure?: string;
}

export class BonCommandePDFDetail implements IBonCommandePDFDetail {
  constructor(
    public dateEnregistrement?: string,
    public heureEnregistrement?: string,
    public userCreation?: string,
    public numCommande?: string,
    public nomParticipant?: string,
    public matriculeParticipant?: string,
    public nomEntreprise?: string,
    public dateNaissParticipant?: string,
    public lieuNaissParticipant?: string,
    public dateAdhesion?: string,
    public adresseParticipant?: string,
    public nomBeneficiaire?: string,
    public lienParente?: string,
    public dateNaissBeneficiaire?: string,
    public lieuNaissBeneficiaire?: string,
    public codePrestataire?: string,
    public libPrestataire?: string,
    public telPrestataire?: string,
    public adressPrestataire?: string,
    public nomStructure?: string,
    public adresseStructure?: string,
    public telStructure?: string,
    public mailStructure?: string
  ) {}
}
