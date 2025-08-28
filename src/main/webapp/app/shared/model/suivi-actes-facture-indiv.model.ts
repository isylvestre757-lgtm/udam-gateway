export interface ISuiviActesFactureIndivDto {
  idPrestation?: number;

  libellePrestation?: string;

  nombre?: number;

  montant?: number;

  ticketModerateur?: number;

  tiersPayant?: number;
}

export class SuiviActesFactureIndivDto implements ISuiviActesFactureIndivDto {
  constructor(
    public idPrestation?: number,
    public libellePrestation?: string,
    public nombre?: number,
    public montant?: number,
    public ticketModerateur?: number,
    public tiersPayant?: number
  ) {}
}
