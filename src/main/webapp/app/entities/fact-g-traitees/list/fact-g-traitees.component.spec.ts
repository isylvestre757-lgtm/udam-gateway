import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { FactGTraiteesService } from '../service/fact-g-traitees.service';

import { FactGTraiteesComponent } from './fact-g-traitees.component';

describe('Component Tests', () => {
  describe('FactGTraitees Management Component', () => {
    let comp: FactGTraiteesComponent;
    let fixture: ComponentFixture<FactGTraiteesComponent>;
    let service: FactGTraiteesService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [FactGTraiteesComponent],
      })
        .overrideTemplate(FactGTraiteesComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(FactGTraiteesComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(FactGTraiteesService);

      const headers = new HttpHeaders().append('link', 'link;link');
      spyOn(service, 'query').and.returnValue(
        of(
          new HttpResponse({
            body: [{ id: 123 }],
            headers,
          })
        )
      );
    });

    it('Should call load all on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(service.query).toHaveBeenCalled();
      expect(comp.factGTraitees?.[0]).toEqual(jasmine.objectContaining({ id: 123 }));
    });
  });
});
