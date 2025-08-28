import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { MutuelleService } from '../service/mutuelle.service';
import { MutuelleDeleteDialogComponent } from '../delete/mutuelle-delete-dialog.component';
import { IMutuelle } from 'app/shared/model/mutuelle.model';

@Component({
  selector: 'jhi-mutuelle',
  templateUrl: './mutuelle.component.html',
})
export class MutuelleComponent implements OnInit {
  mutuelles?: IMutuelle[];
  isLoading = false;

  constructor(protected mutuelleService: MutuelleService, protected modalService: NgbModal) {}

  loadAll(): void {
    this.isLoading = true;

    this.mutuelleService.query().subscribe(
      (res: HttpResponse<IMutuelle[]>) => {
        this.isLoading = false;
        this.mutuelles = res.body ?? [];
      },
      () => {
        this.isLoading = false;
      }
    );
  }

  ngOnInit(): void {
    this.loadAll();
  }

  trackId(index: number, item: IMutuelle): number {
    return item.id!;
  }

  delete(mutuelle: IMutuelle): void {
    const modalRef = this.modalService.open(MutuelleDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.mutuelle = mutuelle;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadAll();
      }
    });
  }
}
