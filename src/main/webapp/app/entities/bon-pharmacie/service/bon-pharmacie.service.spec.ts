import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IBonPharmacie, BonPharmacie } from '../bon-pharmacie.model';

import { BonPharmacieService } from './bon-pharmacie.service';

describe('Service Tests', () => {
  describe('BonPharmacie Service', () => {
    let service: BonPharmacieService;
    let httpMock: HttpTestingController;
    let elemDefault: IBonPharmacie;
    let expectedResult: IBonPharmacie | IBonPharmacie[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(BonPharmacieService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        numeroBon: 'AAAAAAA',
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

      it('should create a BonPharmacie', () => {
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

        service.create(new BonPharmacie()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a BonPharmacie', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            numeroBon: 'BBBBBB',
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

      it('should partial update a BonPharmacie', () => {
        const patchObject = Object.assign(
          {
            numeroBon: 'BBBBBB',
            userInsertId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new BonPharmacie()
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

      it('should return a list of BonPharmacie', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            numeroBon: 'BBBBBB',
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

      it('should delete a BonPharmacie', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addBonPharmacieToCollectionIfMissing', () => {
        it('should add a BonPharmacie to an empty array', () => {
          const bonPharmacie: IBonPharmacie = { id: 123 };
          expectedResult = service.addBonPharmacieToCollectionIfMissing([], bonPharmacie);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(bonPharmacie);
        });

        it('should not add a BonPharmacie to an array that contains it', () => {
          const bonPharmacie: IBonPharmacie = { id: 123 };
          const bonPharmacieCollection: IBonPharmacie[] = [
            {
              ...bonPharmacie,
            },
            { id: 456 },
          ];
          expectedResult = service.addBonPharmacieToCollectionIfMissing(bonPharmacieCollection, bonPharmacie);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a BonPharmacie to an array that doesn't contain it", () => {
          const bonPharmacie: IBonPharmacie = { id: 123 };
          const bonPharmacieCollection: IBonPharmacie[] = [{ id: 456 }];
          expectedResult = service.addBonPharmacieToCollectionIfMissing(bonPharmacieCollection, bonPharmacie);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(bonPharmacie);
        });

        it('should add only unique BonPharmacie to an array', () => {
          const bonPharmacieArray: IBonPharmacie[] = [{ id: 123 }, { id: 456 }, { id: 61674 }];
          const bonPharmacieCollection: IBonPharmacie[] = [{ id: 123 }];
          expectedResult = service.addBonPharmacieToCollectionIfMissing(bonPharmacieCollection, ...bonPharmacieArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const bonPharmacie: IBonPharmacie = { id: 123 };
          const bonPharmacie2: IBonPharmacie = { id: 456 };
          expectedResult = service.addBonPharmacieToCollectionIfMissing([], bonPharmacie, bonPharmacie2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(bonPharmacie);
          expect(expectedResult).toContain(bonPharmacie2);
        });

        it('should accept null and undefined values', () => {
          const bonPharmacie: IBonPharmacie = { id: 123 };
          expectedResult = service.addBonPharmacieToCollectionIfMissing([], null, bonPharmacie, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(bonPharmacie);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
