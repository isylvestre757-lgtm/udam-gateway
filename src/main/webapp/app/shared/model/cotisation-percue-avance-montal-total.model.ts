import { ICotisationPercueAvance } from './cotisation-percu-avance.model';

export interface ICotisationPercuAvanceMontantTotal {
  cotisations?: ICotisationPercueAvance[];
  montantTotal?: number;
}

export class CotisationPercuAvanceMontantTotal implements ICotisationPercuAvanceMontantTotal {
  constructor(public cotisations?: ICotisationPercueAvance[], public montantTotal?: number) {}
}
