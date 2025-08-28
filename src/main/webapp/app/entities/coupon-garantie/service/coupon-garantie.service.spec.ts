import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_FORMAT, DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ICouponGarantie, CouponGarantie } from '../coupon-garantie.model';

import { CouponGarantieService } from './coupon-garantie.service';

describe('Service Tests', () => {
  describe('CouponGarantie Service', () => {
    let service: CouponGarantieService;
    let httpMock: HttpTestingController;
    let elemDefault: ICouponGarantie;
    let expectedResult: ICouponGarantie | ICouponGarantie[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(CouponGarantieService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        libelle: 'AAAAAAA',
        description: 'AAAAAAA',
        dateDebut: currentDate,
        dateFin: currentDate,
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
            dateDebut: currentDate.format(DATE_FORMAT),
            dateFin: currentDate.format(DATE_FORMAT),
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

      it('should create a CouponGarantie', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateDebut: currentDate.format(DATE_FORMAT),
            dateFin: currentDate.format(DATE_FORMAT),
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateDebut: currentDate,
            dateFin: currentDate,
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.create(new CouponGarantie()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a CouponGarantie', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            libelle: 'BBBBBB',
            description: 'BBBBBB',
            dateDebut: currentDate.format(DATE_FORMAT),
            dateFin: currentDate.format(DATE_FORMAT),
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
            dateDebut: currentDate,
            dateFin: currentDate,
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

      it('should partial update a CouponGarantie', () => {
        const patchObject = Object.assign(
          {
            structureId: 1,
            userInsertId: 1,
            userUpdateId: 1,
          },
          new CouponGarantie()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateDebut: currentDate,
            dateFin: currentDate,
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

      it('should return a list of CouponGarantie', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            libelle: 'BBBBBB',
            description: 'BBBBBB',
            dateDebut: currentDate.format(DATE_FORMAT),
            dateFin: currentDate.format(DATE_FORMAT),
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
            dateDebut: currentDate,
            dateFin: currentDate,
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

      it('should delete a CouponGarantie', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addCouponGarantieToCollectionIfMissing', () => {
        it('should add a CouponGarantie to an empty array', () => {
          const couponGarantie: ICouponGarantie = { id: 123 };
          expectedResult = service.addCouponGarantieToCollectionIfMissing([], couponGarantie);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(couponGarantie);
        });

        it('should not add a CouponGarantie to an array that contains it', () => {
          const couponGarantie: ICouponGarantie = { id: 123 };
          const couponGarantieCollection: ICouponGarantie[] = [
            {
              ...couponGarantie,
            },
            { id: 456 },
          ];
          expectedResult = service.addCouponGarantieToCollectionIfMissing(couponGarantieCollection, couponGarantie);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a CouponGarantie to an array that doesn't contain it", () => {
          const couponGarantie: ICouponGarantie = { id: 123 };
          const couponGarantieCollection: ICouponGarantie[] = [{ id: 456 }];
          expectedResult = service.addCouponGarantieToCollectionIfMissing(couponGarantieCollection, couponGarantie);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(couponGarantie);
        });

        it('should add only unique CouponGarantie to an array', () => {
          const couponGarantieArray: ICouponGarantie[] = [{ id: 123 }, { id: 456 }, { id: 50061 }];
          const couponGarantieCollection: ICouponGarantie[] = [{ id: 123 }];
          expectedResult = service.addCouponGarantieToCollectionIfMissing(couponGarantieCollection, ...couponGarantieArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const couponGarantie: ICouponGarantie = { id: 123 };
          const couponGarantie2: ICouponGarantie = { id: 456 };
          expectedResult = service.addCouponGarantieToCollectionIfMissing([], couponGarantie, couponGarantie2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(couponGarantie);
          expect(expectedResult).toContain(couponGarantie2);
        });

        it('should accept null and undefined values', () => {
          const couponGarantie: ICouponGarantie = { id: 123 };
          expectedResult = service.addCouponGarantieToCollectionIfMissing([], null, couponGarantie, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(couponGarantie);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
