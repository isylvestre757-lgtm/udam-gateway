import { Moment } from 'moment';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

export interface ITraitementFacture {
  id?: number;
  userId?: number;
  dateTraitement?: Moment;
  etatTraitement?: string;
  montant?: number;
  ticketModerateur?: number;
  ina?: string;
  assureurId?: number;
  serviceTraitant?: string;
  assureId?: number;
  motif?: string;
  commentaire?: string;
  prestataireId?: number;
  tiersPayant?: number;
  factureGlobale?: IFactureGlobale;
  factureIndividuel?: IFactureIndividuel;
}

export class TraitementFacture implements ITraitementFacture {
  constructor(
    public id?: number,
    public userId?: number,
    public dateTraitement?: Moment,
    public etatTraitement?: string,
    public montant?: number,
    public ticketModerateur?: number,
    public ina?: string,
    public assureurId?: number,
    public serviceTraitant?: string,
    public assureId?: number,
    public motif?: string,
    public commentaire?: string,
    public prestataireId?: number,
    public tiersPayant?: number,
    public factureGlobale?: IFactureGlobale,
    public factureIndividuel?: IFactureIndividuel
  ) {}
}
