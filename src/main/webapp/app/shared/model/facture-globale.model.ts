import { IPrestataire } from './prestataire.model';
import { IMutuelle } from './mutuelle.model';
import { IFactureIndividuel } from './facture-individuel.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import * as dayjs from 'dayjs';

export interface IFactureGlobale {
  id?: number;
  code?: string;
  numero?: string;
  libellePrestataire?: string | null;
  insertDate?: any;
  updateDate?: any;
  insertUserId?: number | null;
  updateUserId?: number | null;
  version?: number | null;
  etat?: string | null;
  dateEmission?: any;
  dateReception?: any;
  montant?: number;
  dateDebut?: any;
  dateFin?: any;
  prestataireId?: number;
  prestataire?: IPrestataire | null;
  assureur?: IMutuelle | null;
  assureurId?: number;
  nbrFacturesIndiv?: number;
  description?: string;
  nbrPatient?: number;
  tiersPayant?: number;
  ticketModerateur?: number;
  typeBeneficiaireId?: number;
  typeBeneficiaire?: ITypeBeneficiaire;
  listFacturesIndivs?: IFactureIndividuel[];
  typeStructureId?: number;
  regionId?: number;
  departementId?: number;
  communeId?: number;
  codeStructure?: string;
  typeStructure?: string;
  estGratuit?: boolean;
}

export class FactureGlobale implements IFactureGlobale {
  constructor(
    public id?: number,
    public code?: string,
    public numero?: string,
    public libellePrestataire?: string | null,
    public insertDate?: dayjs.Dayjs | null,
    public updateDate?: dayjs.Dayjs | null,
    public insertUserId?: number | null,
    public updateUserId?: number | null,
    public version?: number | null,
    public etat?: string | null,
    public dateEmission?: dayjs.Dayjs | null,
    public dateReception?: dayjs.Dayjs | null,
    public montant?: number,
    public dateDebut?: any,
    public dateFin?: any,
    public periode?: number,
    public prestataireId?: number,
    public assureurId?: number,
    public prestataire?: IPrestataire | null,
    public assureur?: IMutuelle | null,
    public nbrFacturesIndiv?: number,
    public description?: string,
    public nbrPatient?: number,
    public tiersPayant?: number,
    public ticketModerateur?: number,
    public typeBeneficiaireId?: number,
    public typeBeneficiaire?: ITypeBeneficiaire,
    public listFacturesIndivs?: IFactureIndividuel[],
    public typeStructureId?: number,
    public regionId?: number,
    public departementId?: number,
    public communeId?: number,
    public estGratuit?: boolean
  ) {}
}
export function getFactGIdentifier(factureGlobale: IFactureGlobale): number | undefined {
  return factureGlobale.id;
}
