import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
// import { createRequestOption } from 'app/shared';
// import { AuthServerProvider } from 'app/core';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';

type EntityResponseType = HttpResponse<ITypePiece>;
type EntityArrayResponseType = HttpResponse<ITypePiece[]>;

@Injectable({ providedIn: 'root' })
export class TypePieceService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-pieces';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(typePiece: ITypePiece): Observable<EntityResponseType> {
    return this.http.post<ITypePiece>(this.resourceUrl, typePiece, { headers: this.header, observe: 'response' });
  }

  update(typePiece: ITypePiece): Observable<EntityResponseType> {
    return this.http.put<ITypePiece>(this.resourceUrl, typePiece, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypePiece>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypePiece[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}
