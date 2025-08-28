export interface ISousMenuDto {
  title?: string;
  icon?: string;
  active?: boolean;
  routerLink?: string;
  type?: string;
  ordre?: number;
}

export class SousMenuDto implements ISousMenuDto {
  constructor(
    public title?: string,
    public icon?: string,
    public active?: boolean,
    public routerLink?: string,
    public type?: string,
    public ordre?: number
  ) {}
}
