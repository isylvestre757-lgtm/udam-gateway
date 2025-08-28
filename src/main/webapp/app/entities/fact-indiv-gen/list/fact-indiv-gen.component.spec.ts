import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { FactIndivGenService } from '../service/fact-indiv-gen.service';

import { FactIndivGenComponent } from './fact-indiv-gen.component';

describe('Component Tests', () => {
  describe('FactIndivGen Management Component', () => {
    let comp: FactIndivGenComponent;
    let fixture: ComponentFixture<FactIndivGenComponent>;
    let service: FactIndivGenService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [FactIndivGenComponent],
      })
        .overrideTemplate(FactIndivGenComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(FactIndivGenComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(FactIndivGenService);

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
      expect(comp.factIndivGens?.[0]).toEqual(jasmine.objectContaining({ id: 123 }));
    });
  });
});
