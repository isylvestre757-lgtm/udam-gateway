import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IPrestataireSoin, PrestataireSoin } from '../prestataire-soin.model';

import { PrestataireSoinService } from './prestataire-soin.service';

describe('Service Tests', () => {
  describe('PrestataireSoin Service', () => {
    let service: PrestataireSoinService;
    let httpMock: HttpTestingController;
    let elemDefault: IPrestataireSoin;
    let expectedResult: IPrestataireSoin | IPrestataireSoin[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(PrestataireSoinService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        nom: 'AAAAAAA',
        prenom: 'AAAAAAA',
        email: 'AAAAAAA',
        telephone: 'AAAAAAA',
        adresse: 'AAAAAAA',
        structureId: 0,
        userInsertId: 0,
        userUpdateId: 0,
        dateInsert: currentDate,
        dateUpdate: currentDate,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign(
          {
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a PrestataireSoin', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.create(new PrestataireSoin()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a PrestataireSoin', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            nom: 'BBBBBB',
            prenom: 'BBBBBB',
            email: 'BBBBBB',
            telephone: 'BBBBBB',
            adresse: 'BBBBBB',
            structureId: 1,
            userInsertId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a PrestataireSoin', () => {
        const patchObject = Object.assign(
          {
            prenom: 'BBBBBB',
            adresse: 'BBBBBB',
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new PrestataireSoin()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of PrestataireSoin', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            nom: 'BBBBBB',
            prenom: 'BBBBBB',
            email: 'BBBBBB',
            telephone: 'BBBBBB',
            adresse: 'BBBBBB',
            structureId: 1,
            userInsertId: 1,
            userUpdateId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a PrestataireSoin', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addPrestataireSoinToCollectionIfMissing', () => {
        it('should add a PrestataireSoin to an empty array', () => {
          const prestataireSoin: IPrestataireSoin = { id: 123 };
          expectedResult = service.addPrestataireSoinToCollectionIfMissing([], prestataireSoin);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(prestataireSoin);
        });

        it('should not add a PrestataireSoin to an array that contains it', () => {
          const prestataireSoin: IPrestataireSoin = { id: 123 };
          const prestataireSoinCollection: IPrestataireSoin[] = [
            {
              ...prestataireSoin,
            },
            { id: 456 },
          ];
          expectedResult = service.addPrestataireSoinToCollectionIfMissing(prestataireSoinCollection, prestataireSoin);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a PrestataireSoin to an array that doesn't contain it", () => {
          const prestataireSoin: IPrestataireSoin = { id: 123 };
          const prestataireSoinCollection: IPrestataireSoin[] = [{ id: 456 }];
          expectedResult = service.addPrestataireSoinToCollectionIfMissing(prestataireSoinCollection, prestataireSoin);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(prestataireSoin);
        });

        it('should add only unique PrestataireSoin to an array', () => {
          const prestataireSoinArray: IPrestataireSoin[] = [{ id: 123 }, { id: 456 }, { id: 71358 }];
          const prestataireSoinCollection: IPrestataireSoin[] = [{ id: 123 }];
          expectedResult = service.addPrestataireSoinToCollectionIfMissing(prestataireSoinCollection, ...prestataireSoinArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const prestataireSoin: IPrestataireSoin = { id: 123 };
          const prestataireSoin2: IPrestataireSoin = { id: 456 };
          expectedResult = service.addPrestataireSoinToCollectionIfMissing([], prestataireSoin, prestataireSoin2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(prestataireSoin);
          expect(expectedResult).toContain(prestataireSoin2);
        });

        it('should accept null and undefined values', () => {
          const prestataireSoin: IPrestataireSoin = { id: 123 };
          expectedResult = service.addPrestataireSoinToCollectionIfMissing([], null, prestataireSoin, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(prestataireSoin);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
