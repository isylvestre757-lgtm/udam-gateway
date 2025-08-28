import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IRegistreAchat } from './model/registre-achat.model';
import { IPaiementAchat } from '../paiement-achat/model/paiement-achat.model';
import { PaiementAchatService } from '../paiement-achat';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'jhi-registre-achat-detail',
  templateUrl: './registre-achat-detail.component.html',
  styleUrls: ['./paiement.scss'],
})
export class RegistreAchatDetailComponent implements OnInit {
  registreAchat?: IRegistreAchat;
  paiementAchats?: IPaiementAchat[];

  constructor(protected activatedRoute: ActivatedRoute, protected paiementAchatService: PaiementAchatService, public datePipe: DatePipe) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ registreAchat }) => {
      if (registreAchat) {
        this.registreAchat = registreAchat;
        console.log('   ::::::::::::: ', this.registreAchat);
        this.paiementAchatService.findPaieAchByRegAch(registreAchat.id).subscribe(
          (res: HttpResponse<IPaiementAchat[]>) => {
            if (res.body) {
              this.paiementAchats = res.body;

              /* for (const p of this.paiementAchats) {
                                p.montant = this.formatMillier(p.montant);
                            } */
            }
          },
          (res: HttpErrorResponse) => {
            console.log('HttpErrorResponse', res.message);
          }
        );
      }
    });
  }
  previousState(): void {
    window.history.back();
  }
}
