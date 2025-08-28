import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { FactGTraiteesService } from './fact-g-traitees.service';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';

describe('Service Tests', () => {
  describe('FactGTraitees Service', () => {
    let service: FactGTraiteesService;
    let httpMock: HttpTestingController;
    let elemDefault: IFactureGlobale;
    let expectedResult: IFactureGlobale | IFactureGlobale[] | boolean | null;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
      });
      expectedResult = null;
      service = TestBed.inject(FactGTraiteesService);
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

      it('should create a FactGTraitees', () => {
        const returnedFromService = Object.assign(
          {
            id: 0,
          },
          elemDefault
        );

        const expected = Object.assign({}, returnedFromService);

        service.create(new FactureGlobale()).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'POST' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should update a FactGTraitees', () => {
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

      it('should partial update a FactGTraitees', () => {
        const patchObject = Object.assign({}, new FactureGlobale());

        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = Object.assign({}, returnedFromService);

        service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

        const req = httpMock.expectOne({ method: 'PATCH' });
        req.flush(returnedFromService);
        expect(expectedResult).toMatchObject(expected);
      });

      it('should return a list of FactGTraitees', () => {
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

      it('should delete a FactGTraitees', () => {
        service.delete(123).subscribe(resp => (expectedResult = resp.ok));

        const req = httpMock.expectOne({ method: 'DELETE' });
        req.flush({ status: 200 });
        expect(expectedResult);
      });

      describe('addFactGTraiteesToCollectionIfMissing', () => {
        it('should add a FactGTraitees to an empty array', () => {
          const factGTraitees: IFactureGlobale = { id: 123 };
          expectedResult = service.addFactGTraiteesToCollectionIfMissing([], factGTraitees);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(factGTraitees);
        });

        it('should not add a FactGTraitees to an array that contains it', () => {
          const factGTraitees: IFactureGlobale = { id: 123 };
          const factGTraiteesCollection: IFactureGlobale[] = [
            {
              ...factGTraitees,
            },
            { id: 456 },
          ];
          expectedResult = service.addFactGTraiteesToCollectionIfMissing(factGTraiteesCollection, factGTraitees);
          expect(expectedResult).toHaveLength(2);
        });

        it("should add a FactGTraitees to an array that doesn't contain it", () => {
          const factGTraitees: IFactureGlobale = { id: 123 };
          const factGTraiteesCollection: IFactureGlobale[] = [{ id: 456 }];
          expectedResult = service.addFactGTraiteesToCollectionIfMissing(factGTraiteesCollection, factGTraitees);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(factGTraitees);
        });

        it('should add only unique FactGTraitees to an array', () => {
          const factGTraiteesArray: IFactureGlobale[] = [{ id: 123 }, { id: 456 }, { id: 21523 }];
          const factGTraiteesCollection: IFactureGlobale[] = [{ id: 123 }];
          expectedResult = service.addFactGTraiteesToCollectionIfMissing(factGTraiteesCollection, ...factGTraiteesArray);
          expect(expectedResult).toHaveLength(3);
        });

        it('should accept varargs', () => {
          const factGTraitees: IFactureGlobale = { id: 123 };
          const factGTraitees2: IFactureGlobale = { id: 456 };
          expectedResult = service.addFactGTraiteesToCollectionIfMissing([], factGTraitees, factGTraitees2);
          expect(expectedResult).toHaveLength(2);
          expect(expectedResult).toContain(factGTraitees);
          expect(expectedResult).toContain(factGTraitees2);
        });

        it('should accept null and undefined values', () => {
          const factGTraitees: IFactureGlobale = { id: 123 };
          expectedResult = service.addFactGTraiteesToCollectionIfMissing([], null, factGTraitees, undefined);
          expect(expectedResult).toHaveLength(1);
          expect(expectedResult).toContain(factGTraitees);
        });
      });
    });

    afterEach(() => {
      httpMock.verify();
    });
  });
});
