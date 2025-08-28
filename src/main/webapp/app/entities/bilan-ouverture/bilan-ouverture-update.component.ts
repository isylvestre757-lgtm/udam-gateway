import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, combineLatest } from 'rxjs';
import { BilanOuvertureService } from './bilan-ouverture.service';
import { CompteService } from 'app/entities/compte';
import { ExerciceService } from 'app/entities/exercice';
import { DatePipe } from '@angular/common';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { IBilanOuverture } from './model/bilan-ouverture.model';
import { ICompteStructure } from '../compte-structure/compte-structure.model';
import { IExercice } from '../exercice/model/exercice.model';
import { CompteStructureService } from '../compte-structure/compte-structure.service';
import { ICompte } from '../compte/model/compte.model';
import { TableValeurService } from 'app/entities/table-valeur/service/table-valeur.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import Swal from 'sweetalert2';

@Component({
  selector: 'jhi-bilan-ouverture-update',
  templateUrl: './bilan-ouverture-update.component.html',
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class BilanOuvertureUpdateComponent implements OnInit {
  bilanOuverture!: IBilanOuverture;
  bilanOuvertures!: IBilanOuverture[];
  isSaving = false;
  isLoading = false;

  comptesStructure?: any[];
  //comptesChoisis: IBilanOuverture[] = [];
  comptesChoisis: ICompte[] = [];
  comptesEnregistre: any[] = [];
  compte!: ICompteStructure;

  exercices?: IExercice[];
  dateOuverture?: string;
  dateOuvertureDp: any;
  compteId?: number;
  dateHeureInsert?: string;
  id_structure_connect?: number;
  codeTypeRessource: any;
  typeRessources: any;

  //page
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  allItemsSelected = false;

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected bilanOuvertureService: BilanOuvertureService,
    protected compteService: CompteService,
    protected compteStructureService: CompteStructureService,
    protected exerciceService: ExerciceService,
    protected activatedRoute: ActivatedRoute,
    private datePipe: DatePipe,
    private stateStorageService: StateStorageService,
    private tableValeurService: TableValeurService
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.handleNavigation();
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure du user connecté
    this.activatedRoute.data.subscribe(({ bilanOuverture }) => {
      this.bilanOuverture = bilanOuverture;
    });
    if (this.id_structure_connect) {
      this.exerciceService.findExerciceOpenByStructure(this.id_structure_connect).subscribe(
        (res: HttpResponse<IExercice>) => {
          if (res.body) {
            this.exercices = [];
            this.exercices?.push(res.body);
            this.bilanOuverture.exercice = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

      this.tableValeurService.findTypeRessource().subscribe(
        (res: any) => {
          if (res.body) {
            this.typeRessources = res.body;
            console.error('type Ressource', this.typeRessources);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  previousState(): void {
    window.history.back();
  }

  //loadPage for Pagination

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.compteStructureService
      .query({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe({
        next: (res: HttpResponse<ICompteStructure[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        error: () => {
          this.isLoading = false;
          this.onError('error');
        },
      });
  }

  getCompteByTypeRessource(page?: number, dontNavigate?: boolean): any {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    if (this.codeTypeRessource.id) {
      this.compteStructureService
        .getComptesDuBilanByStrcutureAndTypeRessource(this.id_structure_connect!, this.codeTypeRessource.id, {
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          //sort: this.sort(),
        })
        .subscribe((resultFiche: any) => {
          if (resultFiche.body) {
            this.comptesStructure = resultFiche.body;
            console.log('ma xool', this.comptesStructure);
          }
          this.isLoading = false;
          this.onSuccess(resultFiche.body, resultFiche.headers, pageToLoad, !dontNavigate);
        });
    }
  }

  save(): void {
    this.isSaving = true;

    if (this.bilanOuverture.id !== undefined) {
      this.subscribeToSaveResponse(this.bilanOuvertureService.update(this.bilanOuverture));
    } else {
      for (const compte of this.comptesChoisis) {
        const compteEnregistre: IBilanOuverture = {
          // Propriétés du compte à enregistrer
          dateOuverture: this.bilanOuverture.dateOuverture,
          exercice: this.bilanOuverture.exercice,
          typeRessource: this.codeTypeRessource.code,
          structureId: this.id_structure_connect,
          montant: compte.montant,
          compte,
          // ... autres propriétés du compte
        };
        console.log('compte/////////////////', compte);
        console.log('compteEnregistre/////////////////', compteEnregistre);
        this.subscribeToSaveResponse(this.bilanOuvertureService.create(compteEnregistre));
        // this.compteService.create(compteEnregistre).subscribe((createdCompte) => {
        // Succès de l'enregistrement du compte
        // Vous pouvez effectuer des actions supplémentaires si nécessaire
      }
      /* this.comptesEnregistre.push(this.comptesChoisis);
      for(let i =0;i<this.comptesEnregistre.length;i++){
        this.comptesEnregistre[i].typeRessource = this.codeTypeRessource.code;
        // this.comptesChoisis[i].id=undefined;
        this.comptesEnregistre[i].dateOuverture=this.bilanOuverture.dateOuverture;
        this.comptesEnregistre[i].structureId=this.id_structure_connect;
        this.comptesEnregistre[i].exercice=this.bilanOuverture.exercice;
        this.comptesEnregistre[i].montant=this.bilanOuverture.montant;
        //this.comptesEnregistre[i].compte=this.comptesEnregistre[i];
        console.log('Compte comptesEnregistre iiiiiiiiiiiiii' , this.comptesEnregistre[i]);
        this.subscribeToSaveResponse(this.bilanOuvertureService.create(this.comptesEnregistre[i]));
      }*/
    }
  }

  selectEvent(event: any): void {
    this.compteId = event.id;
    // console.log('compteId ' + this.compteId);
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
  }

  trackExerciceById(index: number, item: IExercice): any {
    return item.id;
  }

  getSelectedPostes(option: ICompteStructure, selectedVals?: ICompteStructure[]): ICompteStructure {
    if (selectedVals) {
      for (const selectedVal of selectedVals) {
        if (option.id === selectedVal.id) {
          return selectedVal;
        }
      }
    }
    return option;
  }

  add(event: any, compte: any): void {
    if (event.target.checked === true) {
      // compte.isChecked = true;
      // this.comptesChoisis.push(compte);
      console.log('bland', compte);

      compte.isChecked = true;
      if (this.comptesChoisis !== undefined) {
        compte.serviceId = compte.id;
        this.comptesChoisis.push(compte);
      }
    } else {
      this.allItemsSelected = false;
      if (this.comptesChoisis !== undefined) {
        for (let i = 0; i < this.comptesChoisis.length; i++) {
          if (this.comptesChoisis[i].id === compte.id) {
            compte.isChecked = false;
            this.comptesChoisis.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = +(page ?? 1);
      const predicate = 'id';
      const ascending = true;
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.getCompteByTypeRessource(pageNumber, true);
      }
    });
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];

    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected onSuccess(data: ICompteStructure[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;

    this.comptesStructure = data ?? [];
    for (const compteChoisi of this.comptesStructure) {
      for (const compte of this.comptesChoisis) {
        if (compteChoisi.id === compte.id) {
          compte.isChecked = true;
        }
      }
    }
    /*// Pour le update
    this.compteStructureService.find(this.compte.id!).subscribe((resultCompte: any) => {
      for (const compte of resultCompte.body) {
        if (this.compte.compte) {
          for (const comptesEnregistres of this.compte.comptes!) {
            if (comptesEnregistres.id === compte.id) {
              compte.isChecked = true;
              this.comptesChoisis.push(comptesEnregistres);
            }
          }
        }
      }
    });*/

    this.ngbPaginationPage = this.page;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IBilanOuverture>>): void {
    result.subscribe(
      (res: HttpResponse<IBilanOuverture>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}
