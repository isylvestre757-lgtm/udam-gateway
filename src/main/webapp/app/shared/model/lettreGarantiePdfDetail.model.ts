export interface ILettreGarantiePDFDetail {
  dateEnregistrement?: string;
  heureEnregistrement?: string;
  userCreation?: string;
  numLettre?: string;
  nomParticipant?: string;
  matriculeParticipant?: string;
  ageParticipant?: string;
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
  specialitePrestataire?: string;
  nomStructure?: string;
  adresseStructure?: string;
  telStructure?: string;
  mailStructure?: string;
}

export class LettreGarantiePDFDetail implements ILettreGarantiePDFDetail {
  constructor(
    public dateEnregistrement?: string,
    public heureEnregistrement?: string,
    public userCreation?: string,
    public numLettre?: string,
    public nomParticipant?: string,
    public matriculeParticipant?: string,
    public ageParticipant?: string,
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
    public specialitePrestataire?: string,
    public nomStructure?: string,
    public adresseStructure?: string,
    public telStructure?: string,
    public mailStructure?: string
  ) {}
}
