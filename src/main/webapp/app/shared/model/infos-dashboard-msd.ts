import { IInfosFactureIndividuelle } from './infos-facture-individuelle.model';

export interface IInfosDashboardMsd {
  nbBenefAjour?: number;
  nbBenefNonAjour?: number;
  nbAdhesionGroupe?: number;
  nbAdhesionFamille?: number;
  nbTBClassique?: number;
  nbTBBSF?: number;
  nbTBCEC?: number;
  nbTBCmuEleve?: number;
  nbTBCmuDaara?: number;
  nbTBAutre?: number;
  nbConvActe?: number;
  nbConvForfait?: number;
  nbFactNonTraitees?: number;
  nbFactTraitees?: number;
}

export class InfosDashboardMsd implements IInfosDashboardMsd {
  constructor(
    public nbBenefAjour?: number,
    public nbBenefNonAjour?: number,
    public nbAdhesionGroupe?: number,
    public nbAdhesionFamile?: number,
    public nbTBClassique?: number,
    public nbTBCEC?: number,
    public nbTBCmuEleve?: number,
    public nbTBCmuDaara?: number,
    public nbTBBSF?: number,
    public nbTBAutre?: number,
    public nbConvActe?: number,
    public nbConvForfait?: number,
    public nbFactNonTraitees?: number,
    public nbFactTraitees?: number
  ) {}
}
