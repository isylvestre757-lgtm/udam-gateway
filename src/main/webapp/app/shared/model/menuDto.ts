import { ISousMenuDto } from './sous-menuDto';

export interface IMenuDto {
  title?: string;
  icon?: string;
  active?: boolean;
  routerLink?: any;
  type?: string;
  submenus?: ISousMenuDto[];
  ordre?: number;
}

export class MenuDto implements IMenuDto {
  constructor(
    public title?: string,
    public icon?: string,
    public active?: boolean,
    public routerLink?: string,
    public type?: string,
    public submenus?: ISousMenuDto[],
    public ordre?: number
  ) {}
}
