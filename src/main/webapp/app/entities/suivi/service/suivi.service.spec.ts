import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ISuivi, Suivi } from '../suivi.model';

import { SuiviService } from './suivi.service';

describe('Service Tests', () => {
  describe('Suivi Service', () => {
    let service: SuiviService;
    let httpMock: HttpTestingController;
    let elemDefault: ISuivi;
    let expectedResult: ISuivi | ISuivi[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(SuiviService);
      httpMock = TestBed.inject(HttpTestingController);

      elemDefault = {
        id: 0,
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

      it('should create a Suivi', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new Suivi()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a Suivi', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.update(expected).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PUT' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should partial update a Suivi', () => {
        const patchObject = Object.assign({}, new Suivi());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of Suivi', () => {
        const returnedFromService = Object.assign(
          {
            id: 1,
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

      it('should delete a Suivi', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addSuiviToCollectionIfMissing', () => {
        it('should add a Suivi to an empty array', () => {
          const suivi: ISuivi = { id: 123 };
          expectedResult = service.addSuiviToCollectionIfMissing([], suivi);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(suivi);
        });

        it('should not add a Suivi to an array that contains it', () => {
          const suivi: ISuivi = { id: 123 };
          const suiviCollection: ISuivi[] = [
            {
              ...suivi,
            },
            { id: 456 },
          ];
          expectedResult = service.addSuiviToCollectionIfMissing(suiviCollection, suivi);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a Suivi to an array that doesn't contain it", () => {
          const suivi: ISuivi = { id: 123 };
          const suiviCollection: ISuivi[] = [{ id: 456 }];
          expectedResult = service.addSuiviToCollectionIfMissing(suiviCollection, suivi);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(suivi);
        });

        it('should add only unique Suivi to an array', () => {
          const suiviArray: ISuivi[] = [{ id: 123 }, { id: 456 }, { id: 99913 }];
          const suiviCollection: ISuivi[] = [{ id: 123 }];
          expectedResult = service.addSuiviToCollectionIfMissing(suiviCollection, ...suiviArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const suivi: ISuivi = { id: 123 };
          const suivi2: ISuivi = { id: 456 };
          expectedResult = service.addSuiviToCollectionIfMissing([], suivi, suivi2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(suivi);
          expect(expectedResult).toContain(suivi2);
        });

        it('should accept null and undefined values', () => {
          const suivi: ISuivi = { id: 123 };
          expectedResult = service.addSuiviToCollectionIfMissing([], null, suivi, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(suivi);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
