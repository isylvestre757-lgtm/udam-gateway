import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IPaquetSoinServiceOffert, PaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';

import { PaquetSoinServiceOffertService } from './paquet-soin-service-offert.service';

describe('Service Tests', () => {
  describe('PaquetSoinServiceOffert Service', () => {
    let service: PaquetSoinServiceOffertService;
    let httpMock: HttpTestingController;
    let elemDefault: IPaquetSoinServiceOffert;
    let expectedResult: IPaquetSoinServiceOffert | IPaquetSoinServiceOffert[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(PaquetSoinServiceOffertService);
      httpMock = TestBed.inject(HttpTestingController);

      elemDefault = {
        id: 0,
        dureePlafond: 0,
        plafondActe: 0,
        plafondParPeriode: 0,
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

      it('should create a PaquetSoinServiceOffert', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new PaquetSoinServiceOffert()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a PaquetSoinServiceOffert', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            dureePlafond: 1,
            plafondActe: 1,
            plafondParPeriode: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a PaquetSoinServiceOffert', () => {
        const patchObject = Object.assign(
          {
            plafondActe: 1,
          },
          new PaquetSoinServiceOffert()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of PaquetSoinServiceOffert', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            dureePlafond: 1,
            plafondActe: 1,
            plafondParPeriode: 1,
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

      it('should delete a PaquetSoinServiceOffert', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addPaquetSoinServiceOffertToCollectionIfMissing', () => {
        it('should add a PaquetSoinServiceOffert to an empty array', () => {
          const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 123 };
          expectedResult = service.addPaquetSoinServiceOffertToCollectionIfMissing([], paquetSoinServiceOffert);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(paquetSoinServiceOffert);
        });

        it('should not add a PaquetSoinServiceOffert to an array that contains it', () => {
          const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 123 };
          const paquetSoinServiceOffertCollection: IPaquetSoinServiceOffert[] = [
            {
              ...paquetSoinServiceOffert,
            },
            { id: 456 },
          ];
          expectedResult = service.addPaquetSoinServiceOffertToCollectionIfMissing(
            paquetSoinServiceOffertCollection,
            paquetSoinServiceOffert
          );
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a PaquetSoinServiceOffert to an array that doesn't contain it", () => {
          const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 123 };
          const paquetSoinServiceOffertCollection: IPaquetSoinServiceOffert[] = [{ id: 456 }];
          expectedResult = service.addPaquetSoinServiceOffertToCollectionIfMissing(
            paquetSoinServiceOffertCollection,
            paquetSoinServiceOffert
          );
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(paquetSoinServiceOffert);
        });

        it('should add only unique PaquetSoinServiceOffert to an array', () => {
          const paquetSoinServiceOffertArray: IPaquetSoinServiceOffert[] = [{ id: 123 }, { id: 456 }, { id: 12102 }];
          const paquetSoinServiceOffertCollection: IPaquetSoinServiceOffert[] = [{ id: 123 }];
          expectedResult = service.addPaquetSoinServiceOffertToCollectionIfMissing(
            paquetSoinServiceOffertCollection,
            ...paquetSoinServiceOffertArray
          );
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 123 };
          const paquetSoinServiceOffert2: IPaquetSoinServiceOffert = { id: 456 };
          expectedResult = service.addPaquetSoinServiceOffertToCollectionIfMissing([], paquetSoinServiceOffert, paquetSoinServiceOffert2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(paquetSoinServiceOffert);
          expect(expectedResult).toContain(paquetSoinServiceOffert2);
        });

        it('should accept null and undefined values', () => {
          const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 123 };
          expectedResult = service.addPaquetSoinServiceOffertToCollectionIfMissing([], null, paquetSoinServiceOffert, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(paquetSoinServiceOffert);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
