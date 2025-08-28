import { IPrestationDTO } from './prestation';
import { IPrestationAvecTauxDTO } from './PrestationAvecTauxDTO';

export interface IPrestationChoisieDTO {
  prestation?: IPrestationAvecTauxDTO | null;
  montant?: number | null;
  montantMax?: number | null;
  montantMin?: number | null;
  qteNbreJour?: number | null;
  mesure?: string | null;
  tauxCouverture?: number | null;
  partClient?: number | null;
  partAssureur?: number | null;
}
export class PrestationChoisieDTO implements IPrestationChoisieDTO {
  constructor(
    public prestation?: IPrestationAvecTauxDTO | null,
    public montant?: number | null,
    public montantMax?: number | null,
    public montantMin?: number | null,
    public qteNbreJour?: number | null,
    public mesure?: string | null,
    public tauxCouverture?: number | null,
    public partClient?: number | null,
    public partAssureur?: number | null
  ) {}
}
