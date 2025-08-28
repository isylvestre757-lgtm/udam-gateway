import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import * as dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IAccountCotisation, AccountCotisation } from '../account-cotisation.model';

import { AccountCotisationService } from './account-cotisation.service';

describe('Service Tests', () => {
  describe('AccountCotisation Service', () => {
    let service: AccountCotisationService;
    let httpMock: HttpTestingController;
    let elemDefault: IAccountCotisation;
    let expectedResult: IAccountCotisation | IAccountCotisation[] | boolean | null;
    let currentDate: dayjs.Dayjs;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(AccountCotisationService);
      httpMock = TestBed.inject(HttpTestingController);
      currentDate = dayjs();

      elemDefault = {
        id: 0,
        montant: 0,
        dateEnregistrement: currentDate,
        typeCotisation: 'AAAAAAA',
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign(
          {
            dateEnregistrement: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a AccountCotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
            dateEnregistrement: currentDate.format(DATE_TIME_FORMAT),
          },
          elemDefault
        );

        const expected = Object.assign(
          {
            dateEnregistrement: currentDate,
          },
          returnedFromService
        );

        service.create(new AccountCotisation()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a AccountCotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            montant: 1,
            dateEnregistrement: currentDate.format(DATE_TIME_FORMAT),
            typeCotisation: 'BBBBBB',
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

      it('should partial update a AccountCotisation', () => {
        const patchObject = Object.assign(
          {
            montant: 1,
            typeCotisation: 'BBBBBB',
          },
          new AccountCotisation()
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

      it('should return a list of AccountCotisation', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            montant: 1,
            dateEnregistrement: currentDate.format(DATE_TIME_FORMAT),
            typeCotisation: 'BBBBBB',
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

      it('should delete a AccountCotisation', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addAccountCotisationToCollectionIfMissing', () => {
        it('should add a AccountCotisation to an empty array', () => {
          const accountCotisation: IAccountCotisation = { id: 123 };
          expectedResult = service.addAccountCotisationToCollectionIfMissing([], accountCotisation);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(accountCotisation);
        });

        it('should not add a AccountCotisation to an array that contains it', () => {
          const accountCotisation: IAccountCotisation = { id: 123 };
          const accountCotisationCollection: IAccountCotisation[] = [
            {
              ...accountCotisation,
            },
            { id: 456 },
          ];
          expectedResult = service.addAccountCotisationToCollectionIfMissing(accountCotisationCollection, accountCotisation);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a AccountCotisation to an array that doesn't contain it", () => {
          const accountCotisation: IAccountCotisation = { id: 123 };
          const accountCotisationCollection: IAccountCotisation[] = [{ id: 456 }];
          expectedResult = service.addAccountCotisationToCollectionIfMissing(accountCotisationCollection, accountCotisation);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(accountCotisation);
        });

        it('should add only unique AccountCotisation to an array', () => {
          const accountCotisationArray: IAccountCotisation[] = [{ id: 123 }, { id: 456 }, { id: 61966 }];
          const accountCotisationCollection: IAccountCotisation[] = [{ id: 123 }];
          expectedResult = service.addAccountCotisationToCollectionIfMissing(accountCotisationCollection, ...accountCotisationArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const accountCotisation: IAccountCotisation = { id: 123 };
          const accountCotisation2: IAccountCotisation = { id: 456 };
          expectedResult = service.addAccountCotisationToCollectionIfMissing([], accountCotisation, accountCotisation2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(accountCotisation);
          expect(expectedResult).toContain(accountCotisation2);
        });

        it('should accept null and undefined values', () => {
          const accountCotisation: IAccountCotisation = { id: 123 };
          expectedResult = service.addAccountCotisationToCollectionIfMissing([], null, accountCotisation, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(accountCotisation);
        });

        it('should return initial array if no AccountCotisation is added', () => {
          const accountCotisationCollection: IAccountCotisation[] = [{ id: 123 }];
          expectedResult = service.addAccountCotisationToCollectionIfMissing(accountCotisationCollection, undefined, null);
          expect(expectedResult).toEqual(accountCotisationCollection);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
