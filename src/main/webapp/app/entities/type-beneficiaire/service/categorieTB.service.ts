import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ICategorieTB, getCategorieTBIdentifier } from 'app/shared/model/categorie-tb.model';
import { isPresent } from 'app/core/util/operators';

type EntityResponseType = HttpResponse<ICategorieTB>;
type EntityArrayResponseType = HttpResponse<ICategorieTB[]>;

@Injectable({ providedIn: 'root' })
export class CategorieTBService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/categoriesTB';
  private header: HttpHeaders;
  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(categorie: ICategorieTB): Observable<EntityResponseType> {
    return this.http.post<ICategorieTB>(this.resourceUrl, categorie, { headers: this.header, observe: 'response' });
  }

  update(categorie: ICategorieTB): Observable<EntityResponseType> {
    return this.http.put<ICategorieTB>(this.resourceUrl, categorie, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICategorieTB>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICategorieTB[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  addCategorieTBToCollectionIfMissing(
    categorieTBCollection: ICategorieTB[],
    ...categorieTBsToCheck: (ICategorieTB | null | undefined)[]
  ): ICategorieTB[] {
    const categorieTBs: ICategorieTB[] = categorieTBsToCheck.filter(isPresent);
    if (categorieTBs.length > 0) {
      const categorieTBCollectionIdentifiers = categorieTBCollection.map(
        typeCotisationItem => getCategorieTBIdentifier(typeCotisationItem)!
      );
      const categorieTBsToAdd = categorieTBs.filter(typeCotisationItem => {
        const typeCotisationIdentifier = getCategorieTBIdentifier(typeCotisationItem);
        if (typeCotisationIdentifier == null || categorieTBCollectionIdentifiers.includes(typeCotisationIdentifier)) {
          return false;
        }
        categorieTBCollectionIdentifiers.push(typeCotisationIdentifier);
        return true;
      });
      return [...categorieTBsToAdd, ...categorieTBCollection];
    }

    //console.log("categorieSharedCollection",categorieTBCollection)
    return categorieTBCollection;
  }
}
