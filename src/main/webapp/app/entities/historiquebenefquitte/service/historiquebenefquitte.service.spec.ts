import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IHistoriquebenefquitte, Historiquebenefquitte } from '../historiquebenefquitte.model';

import { HistoriquebenefquitteService } from './historiquebenefquitte.service';

describe('Service Tests', () => {
  describe('Historiquebenefquitte Service', () => {
    let service: HistoriquebenefquitteService;
    let httpMock: HttpTestingController;
    let elemDefault: IHistoriquebenefquitte;
    let expectedResult: IHistoriquebenefquitte | IHistoriquebenefquitte[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(HistoriquebenefquitteService);
      httpMock = TestBed.inject(HttpTestingController);

      elemDefault = {
        id: 0,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign({}, elemDefault);

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a Historiquebenefquitte', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new Historiquebenefquitte()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Historiquebenefquitte', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a Historiquebenefquitte', () => {
        const patchObject = Object.assign({}, new Historiquebenefquitte());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of Historiquebenefquitte', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a Historiquebenefquitte', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addHistoriquebenefquitteToCollectionIfMissing', () => {
        it('should add a Historiquebenefquitte to an empty array', () => {
          const historiquebenefquitte: IHistoriquebenefquitte = { id: 123 };
          expectedResult = service.addHistoriquebenefquitteToCollectionIfMissing([], historiquebenefquitte);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(historiquebenefquitte);
        });

        it('should not add a Historiquebenefquitte to an array that contains it', () => {
          const historiquebenefquitte: IHistoriquebenefquitte = { id: 123 };
          const historiquebenefquitteCollection: IHistoriquebenefquitte[] = [
            {
              ...historiquebenefquitte,
            },
            { id: 456 },
          ];
          expectedResult = service.addHistoriquebenefquitteToCollectionIfMissing(historiquebenefquitteCollection, historiquebenefquitte);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Historiquebenefquitte to an array that doesn't contain it", () => {
          const historiquebenefquitte: IHistoriquebenefquitte = { id: 123 };
          const historiquebenefquitteCollection: IHistoriquebenefquitte[] = [{ id: 456 }];
          expectedResult = service.addHistoriquebenefquitteToCollectionIfMissing(historiquebenefquitteCollection, historiquebenefquitte);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(historiquebenefquitte);
        });

        it('should add only unique Historiquebenefquitte to an array', () => {
          const historiquebenefquitteArray: IHistoriquebenefquitte[] = [{ id: 123 }, { id: 456 }, { id: 77093 }];
          const historiquebenefquitteCollection: IHistoriquebenefquitte[] = [{ id: 123 }];
          expectedResult = service.addHistoriquebenefquitteToCollectionIfMissing(
            historiquebenefquitteCollection,
            ...historiquebenefquitteArray
          );
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const historiquebenefquitte: IHistoriquebenefquitte = { id: 123 };
          const historiquebenefquitte2: IHistoriquebenefquitte = { id: 456 };
          expectedResult = service.addHistoriquebenefquitteToCollectionIfMissing([], historiquebenefquitte, historiquebenefquitte2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(historiquebenefquitte);
          expect(expectedResult).toContain(historiquebenefquitte2);
        });

        it('should accept null and undefined values', () => {
          const historiquebenefquitte: IHistoriquebenefquitte = { id: 123 };
          expectedResult = service.addHistoriquebenefquitteToCollectionIfMissing([], null, historiquebenefquitte, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(historiquebenefquitte);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
