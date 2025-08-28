import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { ReceptionFactGService } from '../service/reception-fact-g.service';

import { ReceptionFactGComponent } from './reception-fact-g.component';

describe('Component Tests', () => {
  describe('ReceptionFactG Management Component', () => {
    let comp: ReceptionFactGComponent;
    let fixture: ComponentFixture<ReceptionFactGComponent>;
    let service: ReceptionFactGService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [ReceptionFactGComponent],
      })
        .overrideTemplate(ReceptionFactGComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(ReceptionFactGComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(ReceptionFactGService);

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
      expect(comp.receptionFactGS?.[0]).toEqual(jasmine.objectContaining({ id: 123 }));
    });
  });
});
