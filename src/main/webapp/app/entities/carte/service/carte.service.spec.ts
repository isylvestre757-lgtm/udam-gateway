import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ICarte, Carte } from '../carte.model';

import { CarteService } from './carte.service';

describe('Service Tests', () => {
  describe('Carte Service', () => {
    let service: CarteService;
    let httpMock: HttpTestingController;
    let elemDefault: ICarte;
    let expectedResult: ICarte | ICarte[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(CarteService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        statut: 'AAAAAAA',
        dateCreation: currentDate,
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
            dateCreation: currentDate.format(DATE_TIME_FORMAT),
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

      it('should create a Carte', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateCreation: currentDate.format(DATE_TIME_FORMAT),
            dateInsert: currentDate.format(DATE_TIME_FORMAT),
            dateUpdate: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateCreation: currentDate,
            dateInsert: currentDate,
            dateUpdate: currentDate,
          },
          returnedFromService
        );

        service.create(new Carte()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Carte', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            statut: 'BBBBBB',
            dateCreation: currentDate.format(DATE_TIME_FORMAT),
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
            dateCreation: currentDate,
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

      it('should partial update a Carte', () => {
        const patchObject = Object.assign(
          {
            statut: 'BBBBBB',
            dateCreation: currentDate.format(DATE_TIME_FORMAT),
            structureId: 1,
            userInsertId: 1,
            userUpdateId: 1,
          },
          new Carte()
        );

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign(
          {
            dateCreation: currentDate,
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

      it('should return a list of Carte', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            statut: 'BBBBBB',
            dateCreation: currentDate.format(DATE_TIME_FORMAT),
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
            dateCreation: currentDate,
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

      it('should delete a Carte', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addCarteToCollectionIfMissing', () => {
        it('should add a Carte to an empty array', () => {
          const carte: ICarte = { id: 123 };
          expectedResult = service.addCarteToCollectionIfMissing([], carte);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(carte);
        });

        it('should not add a Carte to an array that contains it', () => {
          const carte: ICarte = { id: 123 };
          const carteCollection: ICarte[] = [
            {
              ...carte,
            },
            { id: 456 },
          ];
          expectedResult = service.addCarteToCollectionIfMissing(carteCollection, carte);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Carte to an array that doesn't contain it", () => {
          const carte: ICarte = { id: 123 };
          const carteCollection: ICarte[] = [{ id: 456 }];
          expectedResult = service.addCarteToCollectionIfMissing(carteCollection, carte);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(carte);
        });

        it('should add only unique Carte to an array', () => {
          const carteArray: ICarte[] = [{ id: 123 }, { id: 456 }, { id: 80748 }];
          const carteCollection: ICarte[] = [{ id: 123 }];
          expectedResult = service.addCarteToCollectionIfMissing(carteCollection, ...carteArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const carte: ICarte = { id: 123 };
          const carte2: ICarte = { id: 456 };
          expectedResult = service.addCarteToCollectionIfMissing([], carte, carte2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(carte);
          expect(expectedResult).toContain(carte2);
        });

        it('should accept null and undefined values', () => {
          const carte: ICarte = { id: 123 };
          expectedResult = service.addCarteToCollectionIfMissing([], null, carte, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(carte);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
