import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IPharmacie, Pharmacie } from '../pharmacie.model';

import { PharmacieService } from './pharmacie.service';

describe('Service Tests', () => {
  describe('Pharmacie Service', () => {
    let service: PharmacieService;
    let httpMock: HttpTestingController;
    let elemDefault: IPharmacie;
    let expectedResult: IPharmacie | IPharmacie[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(PharmacieService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        denomination: 'AAAAAAA',
        adresse: 'AAAAAAA',
        telephone: 'AAAAAAA',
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

      it('should create a Pharmacie', () => {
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

        service.create(new Pharmacie()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Pharmacie', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            denomination: 'BBBBBB',
            adresse: 'BBBBBB',
            telephone: 'BBBBBB',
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

      it('should partial update a Pharmacie', () => {
        const patchObject = Object.assign(
          {
            telephone: 'BBBBBB',
            userInsertId: 1,
            userUpdateId: 1,
          },
          new Pharmacie()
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

      it('should return a list of Pharmacie', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            denomination: 'BBBBBB',
            adresse: 'BBBBBB',
            telephone: 'BBBBBB',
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

      it('should delete a Pharmacie', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addPharmacieToCollectionIfMissing', () => {
        it('should add a Pharmacie to an empty array', () => {
          const pharmacie: IPharmacie = { id: 123 };
          expectedResult = service.addPharmacieToCollectionIfMissing([], pharmacie);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(pharmacie);
        });

        it('should not add a Pharmacie to an array that contains it', () => {
          const pharmacie: IPharmacie = { id: 123 };
          const pharmacieCollection: IPharmacie[] = [
            {
              ...pharmacie,
            },
            { id: 456 },
          ];
          expectedResult = service.addPharmacieToCollectionIfMissing(pharmacieCollection, pharmacie);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Pharmacie to an array that doesn't contain it", () => {
          const pharmacie: IPharmacie = { id: 123 };
          const pharmacieCollection: IPharmacie[] = [{ id: 456 }];
          expectedResult = service.addPharmacieToCollectionIfMissing(pharmacieCollection, pharmacie);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(pharmacie);
        });

        it('should add only unique Pharmacie to an array', () => {
          const pharmacieArray: IPharmacie[] = [{ id: 123 }, { id: 456 }, { id: 78137 }];
          const pharmacieCollection: IPharmacie[] = [{ id: 123 }];
          expectedResult = service.addPharmacieToCollectionIfMissing(pharmacieCollection, ...pharmacieArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const pharmacie: IPharmacie = { id: 123 };
          const pharmacie2: IPharmacie = { id: 456 };
          expectedResult = service.addPharmacieToCollectionIfMissing([], pharmacie, pharmacie2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(pharmacie);
          expect(expectedResult).toContain(pharmacie2);
        });

        it('should accept null and undefined values', () => {
          const pharmacie: IPharmacie = { id: 123 };
          expectedResult = service.addPharmacieToCollectionIfMissing([], null, pharmacie, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(pharmacie);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
