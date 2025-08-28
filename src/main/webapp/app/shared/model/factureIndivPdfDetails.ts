import { IDetailsFactureIndiv } from 'app/entities/details-facture-indiv/details-facture-indiv.model';
import { IFactureIndiv } from 'app/entities/facture-indiv/facture-indiv.model';
import { IBonCommandePDFDetail } from './bonCommandePdfDetail.model';
import { ILettreGarantiePDFDetail } from './lettreGarantiePdfDetail.model';
import { IMedicamentChoisieDTO } from './medicamentChoisie';
import { IPrestationChoisieDTO } from './prestationChoisie';

export interface IFactureIndivPdfDetail {
  factureIndiv?: IFactureIndiv | null;
  detailsFactureIndiv?: IDetailsFactureIndiv[] | null;
  listprestations?: IPrestationChoisieDTO[] | null;
  listmedicaments?: IMedicamentChoisieDTO[] | null;
  bonCommande?: IBonCommandePDFDetail | null;
  lettreGarantie?: ILettreGarantiePDFDetail | null;
}
export class FactureIndivPdfDetail implements IFactureIndivPdfDetail {
  constructor(
    public factureIndiv?: IFactureIndiv | null,
    public detailsFactureIndiv?: IDetailsFactureIndiv[] | null,
    public listprestations?: IPrestationChoisieDTO[] | null,
    public listmedicaments?: IMedicamentChoisieDTO[] | null,
    public bonCommande?: IBonCommandePDFDetail | null,
    public lettreGarantie?: ILettreGarantiePDFDetail | null
  ) {}
}
