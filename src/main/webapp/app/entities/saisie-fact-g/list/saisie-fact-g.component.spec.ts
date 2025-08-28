import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { SaisieFactGService } from '../service/saisie-fact-g.service';

import { SaisieFactGComponent } from './saisie-fact-g.component';

describe('Component Tests', () => {
  describe('SaisieFactG Management Component', () => {
    let comp: SaisieFactGComponent;
    let fixture: ComponentFixture<SaisieFactGComponent>;
    let service: SaisieFactGService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [SaisieFactGComponent],
      })
        .overrideTemplate(SaisieFactGComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(SaisieFactGComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(SaisieFactGService);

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
      expect(comp.saisieFactGS?.[0]).toEqual(jasmine.objectContaining({ id: 123 }));
    });
  });
});
