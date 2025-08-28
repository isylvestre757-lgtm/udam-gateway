import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IServiceOffertConvention } from '../service-offert-convention.model';
import { ServiceOffertConventionService } from '../service/service-offert-convention.service';

@Component({
  templateUrl: './service-offert-convention-delete-dialog.component.html',
})
export class ServiceOffertConventionDeleteDialogComponent {
  serviceOffertConvention?: IServiceOffertConvention;

  constructor(protected serviceOffertConventionService: ServiceOffertConventionService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.serviceOffertConventionService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}
