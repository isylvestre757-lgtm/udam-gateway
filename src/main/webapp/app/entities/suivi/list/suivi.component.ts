import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ISuivi } from '../suivi.model';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { SuiviService } from '../service/suivi.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { IPalmaresBenef, PalmaresBenef } from 'app/shared/model/palmaresBenef.model';
import { IPalmaresPrestataire } from 'app/shared/model/palmaresPrestataire.model';
import { IPalmaresPrestaPharma } from 'app/shared/model/palmaresPrestaPharma.model';
import { JhiAlertService } from 'ng-jhipster';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { LocaliteService } from 'app/entities/localite';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { MutuelleService } from 'app/entities/mutuelle/service/mutuelle.service';
import { IPalmaresUdam } from 'app/shared/model/palmaresUdam.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IPrestaBenef, PrestaBenef } from 'app/shared/model/prestaBenef.model';
import { TypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { IPalmaresTypeBenef } from 'app/shared/model/palmaresTypeBenef.model';

@Component({
  selector: 'jhi-suivi',
  templateUrl: './suivi.component.html',
})
export class SuiviComponent implements OnInit {
  idStructure: any;

  typeBeneficiaires?: ITypeBeneficiaire[];
  prestaBenef?: IPrestaBenef;
  prestaBenf?: IPrestaBenef;
  prestaBenefs?: IPrestaBenef[] = [];

  v_region!: ILocalite | null | undefined;
  v_departement!: ILocalite | null | undefined;
  v_commune!: ILocalite | null | undefined;

  regions!: ILocalite[];
  departements!: ILocalite[];
  communes!: ILocalite[];

  assureur!: IMutuelle;
  idAssureur: any;

  v_dateDebut: any;
  v_dateFin: any;
  palmaresUdam!: IPalmaresUdam | null;
  palmaresBenef!: IPalmaresTypeBenef | null;
  //palmaresBenefConsommateur!: IPalmaresBenef | null;
  //palmaresBenefPresta!: IPalmaresBenef | null;
  palmaresPrestataire!: IPalmaresPrestataire | null;
  // palmaresPrestatairePrestation!: IPalmaresPrestataire | null;
  // palmaresPrestataireActePlusPrescrit!: IPalmaresPrestataire | null;
  // palmaresPrestataireActePlusCher!: IPalmaresPrestataire | null;
  // palmaresPrestatairePharmacie!: IPalmaresPrestataire | null;
  // palmaresPrestatairePharmacieOrdonnance!: IPalmaresPrestaPharma | null;
  // palmaresPrestataireMedicPlusPrescrit!: IPalmaresPrestaPharma | null;
  // palmaresPrestatairMedicPlusCher!: IPalmaresPrestaPharma | null;

  constructor(
    protected jhiAlertService: JhiAlertService,
    protected stateStorageService: StateStorageService,
    protected mutuelleService: MutuelleService,
    protected localiteService: LocaliteService,
    protected suiviService: SuiviService,
    protected typeBeneficiaireService: TypeBeneficiaireService
  ) {}

  ngOnInit(): void {
    this.idStructure = this.stateStorageService.getUserInfos().idStructure;
    this.mutuelleService.findByStructure(this.idStructure).subscribe(
      (res: HttpResponse<IMutuelle>) => {
        console.log('res.body', res.body);
        if (res.body) {
          this.assureur = res.body;
          this.idAssureur = this.assureur.id;
          this.v_region = this.assureur.structure?.region;
          this.v_departement = this.assureur.structure?.departement;
          this.v_commune = this.assureur.structure?.commune;
          console.log(this.v_commune);
          this.getListTypeBenef();
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    

  }

  searchPalmares(): void {
    this.initPrestaList();
    this.palmaresUdam = null;
    this.palmaresPrestataire = null;
    //this.palmaresBenefPresta = null;
    if (this.v_dateDebut !== undefined && this.v_dateDebut !== null && this.v_dateFin !== undefined && this.v_dateFin !== null) {
      if (this.v_dateDebut < this.v_dateFin) {
        if (this.idAssureur !== null) {
          this.palmaresBenef = {
            prestaBenef : this.prestaBenefs,
            dateDebut : String(this.v_dateDebut),
            dateFin : String(this.v_dateFin),
            idStructure : this.idAssureur
          };

          console.log('palmares Type Benef', this.palmaresBenef);

          this.suiviService
            .queryPalmaresUdam({
              assureurId: this.idAssureur,
              dateDebut: this.v_dateDebut,
              dateFin: this.v_dateFin,
            })
            .subscribe((res: HttpResponse<IPalmaresBenef>) => {
              this.palmaresUdam = res.body;
              console.log('palmaresUdam = ', this.palmaresUdam);
            });

            this.suiviService
            .queryPalmaresTypeBenefUdam(this.palmaresBenef)
            .subscribe((res: HttpResponse<IPalmaresTypeBenef>) => {
              this.palmaresBenef = res.body;
              console.log('palmaresBenef = ', this.palmaresUdam);
            });

          this.suiviService
            .queryPalmaresPrestataire({
              assureurId: this.idAssureur,
              dateDebut: this.v_dateDebut,
              dateFin: this.v_dateFin,
              natureFacture: 'PRESTATION',
            })
            .subscribe((res: HttpResponse<IPalmaresPrestataire>) => {
              this.palmaresPrestataire = res.body;
              console.log('prestataire = ', this.palmaresPrestataire);
            });
        }
      } else {
        this.jhiAlertService.error('la date de Fin doit être supérieur à la date dèbut');
      }
    } else {
      this.jhiAlertService.error('Veuillez choisir une période');
    }
  }

  getListTypeBenef() : void{
    this.typeBeneficiaireService
      .queryByStructureId(
        {
          structureId: this.idStructure,
        }
      )
      .subscribe(
        (res: HttpResponse<ITypeBeneficiaire[]>) => {
          if(res.body){
            this.typeBeneficiaires = res.body;
          }
        }
      );
  }

  initPrestaList(): void {
    if(this.typeBeneficiaires){

      for (let i = 0; i < this.typeBeneficiaires .length; i ++ ){
        const presta = new PrestaBenef(this.typeBeneficiaires[i],undefined);
        console.log('presta', presta);
        this.prestaBenefs?.push(presta);
    }

      /*for (const element of this.typeBeneficiaires) {
        
        const prestaBen = new PrestaBenef(element,undefined);
        if(element){
          if(element.id !== null && element.id!==undefined && element.libelle !== null && element.libelle!==undefined){
          
            this.prestaBenf = {
              typeBeneficiaire : element,
              nombrePresta : undefined

            }
            prestaBen.typeBeneficiaire!.id = element.id;
            prestaBen.typeBeneficiaire!.libelle
          }
        }
        prestaBen.nombrePresta = undefined;
        this.prestaBenefs?.push(prestaBen);
      }*/
    }

  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }
}
