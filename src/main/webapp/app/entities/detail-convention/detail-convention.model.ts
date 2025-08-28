import { IConvention } from '../convention/convention.model';

export interface IDetailConvention {
  id?: number;
  convention?: IConvention | null;
}

export class DetailConvention implements IDetailConvention {
  constructor(public id?: number, public convention?: IConvention | null) {}
}

export function getDetailConventionIdentifier(detailConvention: IDetailConvention): number | undefined {
  return detailConvention.id;
}
