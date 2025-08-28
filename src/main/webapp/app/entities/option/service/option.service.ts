import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IOption, getOptionIdentifier } from '../option.model';

export type EntityResponseType = HttpResponse<IOption>;
export type EntityArrayResponseType = HttpResponse<IOption[]>;

@Injectable({ providedIn: 'root' })
export class OptionService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/options');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(option: IOption): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(option);
    return this.http
      .post<IOption>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(option: IOption): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(option);
    return this.http
      .put<IOption>(`${this.resourceUrl}/${getOptionIdentifier(option) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(option: IOption): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(option);
    return this.http
      .patch<IOption>(`${this.resourceUrl}/${getOptionIdentifier(option) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IOption>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IOption[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addOptionToCollectionIfMissing(optionCollection: IOption[], ...optionsToCheck: (IOption | null | undefined)[]): IOption[] {
    const options: IOption[] = optionsToCheck.filter(isPresent);
    if (options.length > 0) {
      const optionCollectionIdentifiers = optionCollection.map(optionItem => getOptionIdentifier(optionItem)!);
      const optionsToAdd = options.filter(optionItem => {
        const optionIdentifier = getOptionIdentifier(optionItem);
        if (optionIdentifier == null || optionCollectionIdentifiers.includes(optionIdentifier)) {
          return false;
        }
        optionCollectionIdentifiers.push(optionIdentifier);
        return true;
      });
      return [...optionsToAdd, ...optionCollection];
    }
    return optionCollection;
  }

  protected convertDateFromClient(option: IOption): IOption {
    return Object.assign({}, option, {
      dateInsert: option.dateInsert?.isValid() ? option.dateInsert.toJSON() : undefined,
      dateUpdate: option.dateUpdate?.isValid() ? option.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((option: IOption) => {
        option.dateInsert = option.dateInsert ? dayjs(option.dateInsert) : undefined;
        option.dateUpdate = option.dateUpdate ? dayjs(option.dateUpdate) : undefined;
      });
    }
    return res;
  }
}
