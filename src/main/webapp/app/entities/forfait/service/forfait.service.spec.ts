import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_FORMAT } from 'app/config/input.constants';
import { IForfait, Forfait } from '../forfait.model';

import { ForfaitService } from './forfait.service';

describe('Service Tests', () => {
  describe('Forfait Service', () => {
    let service: ForfaitService;
    let httpMock: HttpTestingController;
    let elemDefault: IForfait;
    let expectedResult: IForfait | IForfait[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(ForfaitService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        code: 'AAAAAAA',
        libelle: 'AAAAAAA',
        ticketModerateur: 0,
        tiersPayant: 0,
        taux: 0,
        etat: false,
        statut: false,
        structureId: 0,
        userInsert: 0,
        dateInsert: currentDate,
        userUpdateId: 0,
        dateUpdate: currentDate,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign(
          {
            dateInsert: currentDate.format(DATE_FORMAT),
            dateUpdate: currentDate.format(DATE_FORMAT),
          },
          elemDefault
        );

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a Forfait', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateInsert: currentDate.format(DATE_FORMAT),
            dateUpdate: currentDate.format(DATE_FORMAT),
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

        service.create(new Forfait()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Forfait', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
            libelle: 'BBBBBB',
            ticketModerateur: 1,
            tiersPayant: 1,
            taux: 1,
            etat: true,
            statut: true,
            structureId: 1,
            userInsert: 1,
            dateInsert: currentDate.format(DATE_FORMAT),
            userUpdateId: 1,
            dateUpdate: currentDate.format(DATE_FORMAT),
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

      it('should partial update a Forfait', () => {
        const patchObject = Object.assign(
          {
            taux: 1,
          },
          new Forfait()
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

      it('should return a list of Forfait', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            code: 'BBBBBB',
            libelle: 'BBBBBB',
            ticketModerateur: 1,
            tiersPayant: 1,
            taux: 1,
            etat: true,
            statut: true,
            structureId: 1,
            userInsert: 1,
            dateInsert: currentDate.format(DATE_FORMAT),
            userUpdateId: 1,
            dateUpdate: currentDate.format(DATE_FORMAT),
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

      it('should delete a Forfait', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addForfaitToCollectionIfMissing', () => {
        it('should add a Forfait to an empty array', () => {
          const forfait: IForfait = { id: 123 };
          expectedResult = service.addForfaitToCollectionIfMissing([], forfait);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(forfait);
        });

        it('should not add a Forfait to an array that contains it', () => {
          const forfait: IForfait = { id: 123 };
          const forfaitCollection: IForfait[] = [
            {
              ...forfait,
            },
            { id: 456 },
          ];
          expectedResult = service.addForfaitToCollectionIfMissing(forfaitCollection, forfait);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Forfait to an array that doesn't contain it", () => {
          const forfait: IForfait = { id: 123 };
          const forfaitCollection: IForfait[] = [{ id: 456 }];
          expectedResult = service.addForfaitToCollectionIfMissing(forfaitCollection, forfait);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(forfait);
        });

        it('should add only unique Forfait to an array', () => {
          const forfaitArray: IForfait[] = [{ id: 123 }, { id: 456 }, { id: 43781 }];
          const forfaitCollection: IForfait[] = [{ id: 123 }];
          expectedResult = service.addForfaitToCollectionIfMissing(forfaitCollection, ...forfaitArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const forfait: IForfait = { id: 123 };
          const forfait2: IForfait = { id: 456 };
          expectedResult = service.addForfaitToCollectionIfMissing([], forfait, forfait2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(forfait);
          expect(expectedResult).toContain(forfait2);
        });

        it('should accept null and undefined values', () => {
          const forfait: IForfait = { id: 123 };
          expectedResult = service.addForfaitToCollectionIfMissing([], null, forfait, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(forfait);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
