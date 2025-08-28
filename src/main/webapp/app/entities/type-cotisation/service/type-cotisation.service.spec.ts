import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITypeCotisation, TypeCotisation } from '../type-cotisation.model';

import { TypeCotisationService } from './type-cotisation.service';

describe('Service Tests', () => {
  describe('TypeCotisation Service', () => {
    let service: TypeCotisationService;
    let httpMock: HttpTestingController;
    let elemDefault: ITypeCotisation;
    let expectedResult: ITypeCotisation | ITypeCotisation[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TypeCotisationService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        code: 'AAAAAAA',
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

      it('should create a TypeCotisation', () => {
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

        service.create(new TypeCotisation()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a TypeCotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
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

      it('should partial update a TypeCotisation', () => {
        const patchObject = Object.assign(
          {
            userUpdateId: 1,
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new TypeCotisation()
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

      it('should return a list of TypeCotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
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

      it('should delete a TypeCotisation', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTypeCotisationToCollectionIfMissing', () => {
        it('should add a TypeCotisation to an empty array', () => {
          const typeCotisation: ITypeCotisation = { id: 123 };
          expectedResult = service.addTypeCotisationToCollectionIfMissing([], typeCotisation);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(typeCotisation);
        });

        it('should not add a TypeCotisation to an array that contains it', () => {
          const typeCotisation: ITypeCotisation = { id: 123 };
          const typeCotisationCollection: ITypeCotisation[] = [
            {
              ...typeCotisation,
            },
            { id: 456 },
          ];
          expectedResult = service.addTypeCotisationToCollectionIfMissing(typeCotisationCollection, typeCotisation);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a TypeCotisation to an array that doesn't contain it", () => {
          const typeCotisation: ITypeCotisation = { id: 123 };
          const typeCotisationCollection: ITypeCotisation[] = [{ id: 456 }];
          expectedResult = service.addTypeCotisationToCollectionIfMissing(typeCotisationCollection, typeCotisation);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(typeCotisation);
        });

        it('should add only unique TypeCotisation to an array', () => {
          const typeCotisationArray: ITypeCotisation[] = [{ id: 123 }, { id: 456 }, { id: 22062 }];
          const typeCotisationCollection: ITypeCotisation[] = [{ id: 123 }];
          expectedResult = service.addTypeCotisationToCollectionIfMissing(typeCotisationCollection, ...typeCotisationArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const typeCotisation: ITypeCotisation = { id: 123 };
          const typeCotisation2: ITypeCotisation = { id: 456 };
          expectedResult = service.addTypeCotisationToCollectionIfMissing([], typeCotisation, typeCotisation2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(typeCotisation);
          expect(expectedResult).toContain(typeCotisation2);
        });

        it('should accept null and undefined values', () => {
          const typeCotisation: ITypeCotisation = { id: 123 };
          expectedResult = service.addTypeCotisationToCollectionIfMissing([], null, typeCotisation, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(typeCotisation);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
