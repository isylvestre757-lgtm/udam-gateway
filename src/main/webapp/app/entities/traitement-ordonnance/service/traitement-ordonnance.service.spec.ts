import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITraitementOrdonnance, TraitementOrdonnance } from '../traitement-ordonnance.model';

import { TraitementOrdonnanceService } from './traitement-ordonnance.service';

describe('Service Tests', () => {
  describe('TraitementOrdonnance Service', () => {
    let service: TraitementOrdonnanceService;
    let httpMock: HttpTestingController;
    let elemDefault: ITraitementOrdonnance;
    let expectedResult: ITraitementOrdonnance | ITraitementOrdonnance[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TraitementOrdonnanceService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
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

      it('should create a TraitementOrdonnance', () => {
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

        service.create(new TraitementOrdonnance()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a TraitementOrdonnance', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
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

      it('should partial update a TraitementOrdonnance', () => {
        const patchObject = Object.assign(
          {
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new TraitementOrdonnance()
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

      it('should return a list of TraitementOrdonnance', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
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

      it('should delete a TraitementOrdonnance', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTraitementOrdonnanceToCollectionIfMissing', () => {
        it('should add a TraitementOrdonnance to an empty array', () => {
          const traitementOrdonnance: ITraitementOrdonnance = { id: 123 };
          expectedResult = service.addTraitementOrdonnanceToCollectionIfMissing([], traitementOrdonnance);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(traitementOrdonnance);
        });

        it('should not add a TraitementOrdonnance to an array that contains it', () => {
          const traitementOrdonnance: ITraitementOrdonnance = { id: 123 };
          const traitementOrdonnanceCollection: ITraitementOrdonnance[] = [
            {
              ...traitementOrdonnance,
            },
            { id: 456 },
          ];
          expectedResult = service.addTraitementOrdonnanceToCollectionIfMissing(traitementOrdonnanceCollection, traitementOrdonnance);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a TraitementOrdonnance to an array that doesn't contain it", () => {
          const traitementOrdonnance: ITraitementOrdonnance = { id: 123 };
          const traitementOrdonnanceCollection: ITraitementOrdonnance[] = [{ id: 456 }];
          expectedResult = service.addTraitementOrdonnanceToCollectionIfMissing(traitementOrdonnanceCollection, traitementOrdonnance);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(traitementOrdonnance);
        });

        it('should add only unique TraitementOrdonnance to an array', () => {
          const traitementOrdonnanceArray: ITraitementOrdonnance[] = [{ id: 123 }, { id: 456 }, { id: 4701 }];
          const traitementOrdonnanceCollection: ITraitementOrdonnance[] = [{ id: 123 }];
          expectedResult = service.addTraitementOrdonnanceToCollectionIfMissing(
            traitementOrdonnanceCollection,
            ...traitementOrdonnanceArray
          );
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const traitementOrdonnance: ITraitementOrdonnance = { id: 123 };
          const traitementOrdonnance2: ITraitementOrdonnance = { id: 456 };
          expectedResult = service.addTraitementOrdonnanceToCollectionIfMissing([], traitementOrdonnance, traitementOrdonnance2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(traitementOrdonnance);
          expect(expectedResult).toContain(traitementOrdonnance2);
        });

        it('should accept null and undefined values', () => {
          const traitementOrdonnance: ITraitementOrdonnance = { id: 123 };
          expectedResult = service.addTraitementOrdonnanceToCollectionIfMissing([], null, traitementOrdonnance, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(traitementOrdonnance);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
