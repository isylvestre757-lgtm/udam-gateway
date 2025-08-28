import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITypeGroupe, TypeGroupe } from '../type-groupe.model';

import { TypeGroupeService } from './type-groupe.service';

describe('Service Tests', () => {
  describe('TypeGroupe Service', () => {
    let service: TypeGroupeService;
    let httpMock: HttpTestingController;
    let elemDefault: ITypeGroupe;
    let expectedResult: ITypeGroupe | ITypeGroupe[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(TypeGroupeService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        code: 'AAAAAAA',
        libelle: 'AAAAAAA',
        droitAdhesion: 0,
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

      it('should create a TypeGroupe', () => {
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

        service.create(new TypeGroupe()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a TypeGroupe', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
            libelle: 'BBBBBB',
            droitAdhesion: 1,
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

      it('should partial update a TypeGroupe', () => {
        const patchObject = Object.assign(
          {
            libelle: 'BBBBBB',
            userInsertId: 1,
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          new TypeGroupe()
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

      it('should return a list of TypeGroupe', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
            libelle: 'BBBBBB',
            droitAdhesion: 1,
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

      it('should delete a TypeGroupe', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addTypeGroupeToCollectionIfMissing', () => {
        it('should add a TypeGroupe to an empty array', () => {
          const typeGroupe: ITypeGroupe = { id: 123 };
          expectedResult = service.addTypeGroupeToCollectionIfMissing([], typeGroupe);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(typeGroupe);
        });

        it('should not add a TypeGroupe to an array that contains it', () => {
          const typeGroupe: ITypeGroupe = { id: 123 };
          const typeGroupeCollection: ITypeGroupe[] = [
            {
              ...typeGroupe,
            },
            { id: 456 },
          ];
          expectedResult = service.addTypeGroupeToCollectionIfMissing(typeGroupeCollection, typeGroupe);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a TypeGroupe to an array that doesn't contain it", () => {
          const typeGroupe: ITypeGroupe = { id: 123 };
          const typeGroupeCollection: ITypeGroupe[] = [{ id: 456 }];
          expectedResult = service.addTypeGroupeToCollectionIfMissing(typeGroupeCollection, typeGroupe);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(typeGroupe);
        });

        it('should add only unique TypeGroupe to an array', () => {
          const typeGroupeArray: ITypeGroupe[] = [{ id: 123 }, { id: 456 }, { id: 43894 }];
          const typeGroupeCollection: ITypeGroupe[] = [{ id: 123 }];
          expectedResult = service.addTypeGroupeToCollectionIfMissing(typeGroupeCollection, ...typeGroupeArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const typeGroupe: ITypeGroupe = { id: 123 };
          const typeGroupe2: ITypeGroupe = { id: 456 };
          expectedResult = service.addTypeGroupeToCollectionIfMissing([], typeGroupe, typeGroupe2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(typeGroupe);
          expect(expectedResult).toContain(typeGroupe2);
        });

        it('should accept null and undefined values', () => {
          const typeGroupe: ITypeGroupe = { id: 123 };
          expectedResult = service.addTypeGroupeToCollectionIfMissing([], null, typeGroupe, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(typeGroupe);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
