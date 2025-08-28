import { IFactureIndividuel } from './facture-individuel.model';
import { IDetailFactureIndivPresta } from './detail-facture-indiv-presta.model';
import { IUserInfos } from '../model/userInfos';
import { IInfosFactureIndividuelle } from './infos-facture-individuelle.model';
import { IPrestationChoisie } from './prestation-choisie.model';
// import { IReferencesProduit } from './references-produit.model';
import { IClient } from './client.model';
import { IStructure } from './structure.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';

export interface IFactureIndivAvecDetail {
  fi?: IFactureIndividuel;
  dfi?: IDetailFactureIndivPresta[];
  userInfos?: IUserInfos;
  infosFacture?: IInfosFactureIndividuelle;
  prestationsChoisies?: IPrestationChoisie[];
  client?: IClient;
  assureur?: IStructure;
  typeBeneficiaire?: ITypeBeneficiaire;
}

export class FactureIndivAvecDetail implements IFactureIndivAvecDetail {
  constructor(
    public fi: IFactureIndividuel,
    public dfi?: IDetailFactureIndivPresta[],
    public userInfos?: IUserInfos,
    public infosFacture?: IInfosFactureIndividuelle,
    public prestationsChoisies?: IPrestationChoisie[],
    public client?: IClient,
    public assureur?: IStructure,
    public typeBeneficiaire?: ITypeBeneficiaire
  ) {}
}
