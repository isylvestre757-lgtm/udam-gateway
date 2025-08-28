import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export const enum NatureFacture {
  MEDICAMENT = 'MEDICAMENT',
  PRESTATION = 'PRESTATION',
}

export interface IFactureIndividuel {
  id?: number;
  code?: string;
  numero?: string;
  insertDate?: any;
  updateDate?: any;
  insertUserId?: number;
  updateUserId?: number;
  version?: number;
  adhesion?: IAdhesion;
  etat?: string;
  modeIdentification?: string;
  typePiece?: string;
  nimeroPiece?: string;
  dateEmission?: any;
  dateReception?: any;
  montant?: number;
  personnePhysiqueId?: number;
  personnePhysique?: IBeneficiaire;
  prestataireId?: number;
  pointPrestationId?: number;
  assureurId?: number;
  serviceId?: number;
  accompagnantNom?: string;
  accompagnantPrenom?: string;
  accompagnantCni?: string;
  accompagnantRelation?: string;
  accompagnantTel?: string;
  serviceTraitant?: string;
  ticketModerateur?: number;
  tiersPayant?: number;
  natureFacture?: NatureFacture;
  isAccepted?: boolean;
  isEditied?: boolean;
  isCorrected?: boolean;
  typeBeneficiaire?: string;
  datePEC?: string;
  datePrestation?: string;
  estGratuit?: boolean;
}

export class FactureIndividuel implements IFactureIndividuel {
  constructor(
    public id?: number,
    public code?: string,
    public numero?: string,
    public insertDate?: any,
    public updateDate?: any,
    public insertUserId?: number,
    public updateUserId?: number,
    public version?: number,
    public etat?: string,
    public modeIdentification?: string,
    public typePiece?: string,
    public nimeroPiece?: string,
    public dateEmission?: any,
    public dateReception?: any,
    public montant?: number,
    public personnePhysiqueId?: number,
    public personnePhysique?: IBeneficiaire,
    public prestataireId?: number,
    public pointPrestationId?: number,
    public assureurId?: number,
    public serviceId?: number,
    public accompagnantNom?: string,
    public accompagnantPrenom?: string,
    public accompagnantCni?: string,
    public accompagnantRelation?: string,
    public accompagnantTel?: string,
    public serviceTraitant?: string,
    public ticketModerateur?: number,
    public tiersPayant?: number,
    public natureFacture?: NatureFacture,
    public isAccepted?: boolean,
    public isEditied?: boolean,
    public isCorrected?: boolean,
    public estGratuit?: boolean
  ) {}
}
export function getFactIIdentifier(factIndiv: IFactureIndividuel): number | undefined {
  return factIndiv.id;
}
