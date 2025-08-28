import { IDetailFactureIndivForfaitAvecLibelle } from './detail-facture-indiv-forfait-avec-libelle.model';
import { IDetailFactureIndivPrestaAvecLibelle } from './detail-facture-indiv-presta-avec-libelle.model';

export interface IFactureIndivPdf {
  //infos facture
  numFacture?: string;
  dateFacture?: string;
  serviceTraitant?: string;
  medecinTraitant?: string;

  //infos Etat CIvil Assure
  typePieceAssure?: string;
  pieceAssure?: string;
  nomAssure?: string;
  prenomAssure?: string;
  dateNaisAssure?: string;
  lieuNaisAssure?: string;
  sexeAssure?: string;
  adresseAssure?: string;
  matriculeAssure?: string;
  telephoneAssure?: string;

  //infos Assure
  codeAssure?: string;
  inaAssure?: string;
  regimeAssure?: string;
  structureAssurance?: string;
  typeBeneficiaire?: string;
  periodeCouverture?: string;

  //infos Accompagnant
  nomAccompagnant?: string;
  prenomAccompagnant?: string;
  telephoneAccompagnant?: string;

  //Infos Point de prestatation
  codeStructure?: string;
  libelleStructure?: string;

  //infos prestation
  prestations?: IDetailFactureIndivPrestaAvecLibelle[];

  //infos forfait
  forfaits?: IDetailFactureIndivForfaitAvecLibelle[];

  //Infos Montant
  montantFacture?: number;
  ticketModerateur?: number;
  tiersPayant?: number;

  agentFacturation?: string;
}

export class FactureIndivPdf implements IFactureIndivPdf {
  constructor(
    //infos facture
    public numFacture?: string,
    public dateFacture?: string,
    public serviceTraitant?: string,
    public medecinTraitant?: string,
    //infos Etat CIvil Assure
    public typePieceAssure?: string,
    public pieceAssure?: string,
    public nomAssure?: string,
    public prenomAssure?: string,
    public dateNaisAssure?: string,
    public lieuNaisAssure?: string,
    public sexeAssure?: string,
    public adresseAssure?: string,
    public matriculeAssure?: string,
    public telephoneAssure?: string,
    //infos Assure
    public codeAssure?: string,
    public inaAssure?: string,
    public regimeAssure?: string,
    public structureAssurance?: string,
    public typeBeneficiaire?: string,
    public periodeCouverture?: string,
    //infos Accompagnant
    public nomAccompagnant?: string,
    public prenomAccompagnant?: string,
    public telephoneAccompagnant?: string,
    //Infos Point de prestatation
    public codeStructure?: string,
    public libelleStructure?: string,
    //infos prestation
    public prestations?: IDetailFactureIndivPrestaAvecLibelle[],

    //infos forfaits
    public forfaits?: IDetailFactureIndivForfaitAvecLibelle[],
    //Infos Montant
    public montantFacture?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public agentFacturation?: string
  ) {}
}
