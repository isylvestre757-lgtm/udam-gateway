import { IInfosFactureIndividuelle } from './infos-facture-individuelle.model';

export interface IInfosDashboard {
  nbreFacture?: number;

  nbrePatient?: number;

  nbreMoyenPatient?: number;

  moyenneFactureParPatient?: number;

  nbreFactureEnvoyee?: number;

  nbreFactureEnTraitement?: number;

  nbreFactureReglee?: number;

  montantTotal?: number;

  montantMoyen?: number;

  lastFactures?: IInfosFactureIndividuelle[];
}

export class InfosDashboard implements IInfosDashboard {
  constructor(
    public nbreFacture?: number,
    public nbrePatient?: number,
    public nbreMoyenPatient?: number,
    public moyenneFactureParPatient?: number,
    public nbreFactureEnvoyee?: number,
    public nbreFactureEnTraitement?: number,
    public nbreFactureReglee?: number,
    public montantTotal?: number,
    public montantMoyen?: number,
    public lastFactures?: IInfosFactureIndividuelle[]
  ) {}
}
