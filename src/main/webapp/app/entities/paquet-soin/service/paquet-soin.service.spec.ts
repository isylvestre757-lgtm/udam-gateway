import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_FORMAT } from 'app/config/input.constants';
import { IPaquetSoin, PaquetSoin } from '../paquet-soin.model';

import { PaquetSoinService } from './paquet-soin.service';

describe('Service Tests', () => {
  describe('PaquetSoin Service', () => {
    let service: PaquetSoinService;
    let httpMock: HttpTestingController;
    let elemDefault: IPaquetSoin;
    let expectedResult: IPaquetSoin | IPaquetSoin[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(PaquetSoinService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        code: 'AAAAAAA',
        libelle: 'AAAAAAA',
        dateEnregistrement: currentDate,
        userId: 0,
        structureId: 0,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign(
          {
            dateEnregistrement: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a PaquetSoin', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateEnregistrement: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateEnregistrement: currentDate,
          },
          returnedFromService
        );

        service.create(new PaquetSoin()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a PaquetSoin', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
            libelle: 'BBBBBB',
            dateEnregistrement: currentDate.format(DATE_FORMAT),
            userId: 1,
            structureId: 1,
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateEnregistrement: currentDate,
          },
          returnedFromService
        );

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a PaquetSoin', () => {
        const patchObject = Object.assign(
          {
            structureId: 1,
          },
          new PaquetSoin()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateEnregistrement: currentDate,
          },
          returnedFromService
        );

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of PaquetSoin', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
            libelle: 'BBBBBB',
            dateEnregistrement: currentDate.format(DATE_FORMAT),
            userId: 1,
            structureId: 1,
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateEnregistrement: currentDate,
          },
          returnedFromService
        );

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a PaquetSoin', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addPaquetSoinToCollectionIfMissing', () => {
        it('should add a PaquetSoin to an empty array', () => {
          const paquetSoin: IPaquetSoin = { id: 123 };
          expectedResult = service.addPaquetSoinToCollectionIfMissing([], paquetSoin);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(paquetSoin);
        });

        it('should not add a PaquetSoin to an array that contains it', () => {
          const paquetSoin: IPaquetSoin = { id: 123 };
          const paquetSoinCollection: IPaquetSoin[] = [
            {
              ...paquetSoin,
            },
            { id: 456 },
          ];
          expectedResult = service.addPaquetSoinToCollectionIfMissing(paquetSoinCollection, paquetSoin);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a PaquetSoin to an array that doesn't contain it", () => {
          const paquetSoin: IPaquetSoin = { id: 123 };
          const paquetSoinCollection: IPaquetSoin[] = [{ id: 456 }];
          expectedResult = service.addPaquetSoinToCollectionIfMissing(paquetSoinCollection, paquetSoin);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(paquetSoin);
        });

        it('should add only unique PaquetSoin to an array', () => {
          const paquetSoinArray: IPaquetSoin[] = [{ id: 123 }, { id: 456 }, { id: 32967 }];
          const paquetSoinCollection: IPaquetSoin[] = [{ id: 123 }];
          expectedResult = service.addPaquetSoinToCollectionIfMissing(paquetSoinCollection, ...paquetSoinArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const paquetSoin: IPaquetSoin = { id: 123 };
          const paquetSoin2: IPaquetSoin = { id: 456 };
          expectedResult = service.addPaquetSoinToCollectionIfMissing([], paquetSoin, paquetSoin2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(paquetSoin);
          expect(expectedResult).toContain(paquetSoin2);
        });

        it('should accept null and undefined values', () => {
          const paquetSoin: IPaquetSoin = { id: 123 };
          expectedResult = service.addPaquetSoinToCollectionIfMissing([], null, paquetSoin, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(paquetSoin);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
