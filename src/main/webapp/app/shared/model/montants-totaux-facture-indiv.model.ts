export interface IMontantsTotauxFactureIndiv {
  mntTotal?: number;
  ticketModerateur?: number;
  tiersPayant?: number;
}

export class MontantsTotauxFactureIndiv implements IMontantsTotauxFactureIndiv {
  constructor(public mntTotal?: number, public ticketModerateur?: number, public tiersPayant?: number) {}
}
