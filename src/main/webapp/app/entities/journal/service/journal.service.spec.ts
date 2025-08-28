import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IJournal, Journal } from '../journal.model';

import { JournalService } from './journal.service';

describe('Service Tests', () => {
  describe('Journal Service', () => {
    let service: JournalService;
    let httpMock: HttpTestingController;
    let elemDefault: IJournal;
    let expectedResult: IJournal | IJournal[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(JournalService);
      httpMock = TestBed.inject(HttpTestingController);

      elemDefault = {
        id: 0,
        structureId: 0,
      };
    });

    describe('Service methods', () => {
      it('should find an element', () => {
        const returnedFromService = Object.assign({}, elemDefault);

        service.find(123).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(elemDefault);
      });

      it('should create a Journal', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new Journal()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Journal', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            structureId: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a Journal', () => {
        const patchObject = Object.assign({}, new Journal());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of Journal', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
            structureId: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.query().subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'GET' });
        req.flush([returnedFromService]);
        httpMock.verify();
        expect(expectedResult).toContainEqual(expected);
      });

      it('should delete a Journal', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addJournalToCollectionIfMissing', () => {
        it('should add a Journal to an empty array', () => {
          const journal: IJournal = { id: 123 };
          expectedResult = service.addJournalToCollectionIfMissing([], journal);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(journal);
        });

        it('should not add a Journal to an array that contains it', () => {
          const journal: IJournal = { id: 123 };
          const journalCollection: IJournal[] = [
            {
              ...journal,
            },
            { id: 456 },
          ];
          expectedResult = service.addJournalToCollectionIfMissing(journalCollection, journal);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Journal to an array that doesn't contain it", () => {
          const journal: IJournal = { id: 123 };
          const journalCollection: IJournal[] = [{ id: 456 }];
          expectedResult = service.addJournalToCollectionIfMissing(journalCollection, journal);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(journal);
        });

        it('should add only unique Journal to an array', () => {
          const journalArray: IJournal[] = [{ id: 123 }, { id: 456 }, { id: 11638 }];
          const journalCollection: IJournal[] = [{ id: 123 }];
          expectedResult = service.addJournalToCollectionIfMissing(journalCollection, ...journalArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const journal: IJournal = { id: 123 };
          const journal2: IJournal = { id: 456 };
          expectedResult = service.addJournalToCollectionIfMissing([], journal, journal2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(journal);
          expect(expectedResult).toContain(journal2);
        });

        it('should accept null and undefined values', () => {
          const journal: IJournal = { id: 123 };
          expectedResult = service.addJournalToCollectionIfMissing([], null, journal, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(journal);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
