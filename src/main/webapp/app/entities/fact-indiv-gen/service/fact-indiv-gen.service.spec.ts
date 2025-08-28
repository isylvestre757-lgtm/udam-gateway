import { IFactureIndividuel } from './../../../shared/model/facture-individuel.model';
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { FactIndivGenService } from './fact-indiv-gen.service';
import { FactureIndividuel } from '../../../shared/model/facture-individuel.model';

describe('Service Tests', () => {
  describe('FactIndivGen Service', () => {
    let service: FactIndivGenService;
    let httpMock: HttpTestingController;
    let elemDefault: IFactureIndividuel;
    let expectedResult: IFactureIndividuel | IFactureIndividuel[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(FactIndivGenService);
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

      it('should create a FactIndivGen', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new FactureIndividuel()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a FactureIndividuel', () => {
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

      it('should partial update a FactureIndividuel', () => {
        const patchObject = Object.assign({}, new FactureIndividuel());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of FactIndivGen', () => {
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

      it('should delete a FactIndivGen', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addFactIndivGenToCollectionIfMissing', () => {
        it('should add a FactIndivGen to an empty array', () => {
          const factIndivGen: IFactureIndividuel = { id: 123 };
          expectedResult = service.addFactIndivGenToCollectionIfMissing([], factIndivGen);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(factIndivGen);
        });

        it('should not add a FactIndivGen to an array that contains it', () => {
          const factIndivGen: IFactureIndividuel = { id: 123 };
          const factIndivGenCollection: IFactureIndividuel[] = [
            {
              ...factIndivGen,
            },
            { id: 456 },
          ];
          expectedResult = service.addFactIndivGenToCollectionIfMissing(factIndivGenCollection, factIndivGen);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a FactIndivGen to an array that doesn't contain it", () => {
          const factIndivGen: IFactureIndividuel = { id: 123 };
          const factIndivGenCollection: IFactureIndividuel[] = [{ id: 456 }];
          expectedResult = service.addFactIndivGenToCollectionIfMissing(factIndivGenCollection, factIndivGen);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(factIndivGen);
        });

        it('should add only unique FactIndivGen to an array', () => {
          const factIndivGenArray: IFactureIndividuel[] = [{ id: 123 }, { id: 456 }, { id: 91100 }];
          const factIndivGenCollection: IFactureIndividuel[] = [{ id: 123 }];
          expectedResult = service.addFactIndivGenToCollectionIfMissing(factIndivGenCollection, ...factIndivGenArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const factIndivGen: IFactureIndividuel = { id: 123 };
          const factIndivGen2: IFactureIndividuel = { id: 456 };
          expectedResult = service.addFactIndivGenToCollectionIfMissing([], factIndivGen, factIndivGen2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(factIndivGen);
          expect(expectedResult).toContain(factIndivGen2);
        });

        it('should accept null and undefined values', () => {
          const factIndivGen: IFactureIndividuel = { id: 123 };
          expectedResult = service.addFactIndivGenToCollectionIfMissing([], null, factIndivGen, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(factIndivGen);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
