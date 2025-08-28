import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';
import { IBeneficiaireCotisation } from 'app/shared/model/beneficiaireCotisation.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IBeneficiaire } from '../../beneficiaireAjour/beneficiaire.model';
import { DATE_FORMAT2 } from 'app/config/input.constants';

@Component({
  templateUrl: './detail-facture-individuel.html',
})
export class DetailFactureIndividuelComponent implements OnInit {
  @Input() facture?: IFactureIndividuel;
  @Input() beneficiaire?: IBeneficiaire;

  constructor(public activeModal: NgbActiveModal, public beneficiaireService: BeneficiaireService) {}

  ngOnInit(): void {
    console.log(this.facture);
    if (this.facture?.dateEmission !== null && this.facture?.dateEmission !== undefined) {
      this.facture?.dateEmission.format(DATE_FORMAT2) as Date;
    }

    if (this.facture?.dateReception !== null && this.facture?.dateReception !== undefined) {
      this.facture?.dateReception.format(DATE_FORMAT2) as Date;
    }

    this.getBeneficiaire();
  }

  getBeneficiaire(): void {
    if (this.facture?.personnePhysiqueId !== null && this.facture?.personnePhysiqueId !== undefined) {
      this.beneficiaireService.find(this.facture?.personnePhysiqueId).subscribe(res => {
        if (res.body) {
          this.beneficiaire = res.body;
        }
      });
    }
  }

  close(): void {
    this.activeModal.close();
    this.activeModal.dismiss();
  }
}
