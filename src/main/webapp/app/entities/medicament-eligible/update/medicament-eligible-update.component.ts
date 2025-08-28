import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpResponse, HttpHeaders } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subject, Subscription, combineLatest } from 'rxjs';
import { finalize, debounceTime } from 'rxjs/operators';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IInfosMedicamentEligible, InfosMedicamentEligible } from 'app/shared/model/infos-medicament-eligible';
import { IMedicamentEligible, MedicamentEligible } from '../medicament-eligible.model';
import { MedicamentEligibleService } from '../service/medicament-eligible.service';
import { IMedicament, Medicament } from 'app/shared/model/medicament.model';
import { timeStamp } from 'console';

@Component({
  selector: 'jhi-medicament-eligible-update',
  templateUrl: './medicament-eligible-update.component.html',
})
export class MedicamentEligibleUpdateComponent implements OnInit {
  isSaving = false;
  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  infosMedicamentEligible!: IInfosMedicamentEligible;
  medicamentEligible!: MedicamentEligible;
  medicamentEligibles!: MedicamentEligible[];
  medicaments!: IMedicament[];
  medicament!: IMedicament;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  title!: string;
  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;
  typeStructureId!: any;
  structureId!: any;
  previousPage: any;
  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;
  medicamentId?: number;

  editForm = this.fb.group({
    id: [],
    medicamentId: [],
    typeAssureurId: [],
    gestionnaireId: [],
    eligible: [],
  });

  constructor(
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected medicamentEligibleService: MedicamentEligibleService,
    protected fb: FormBuilder
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  trackMedicamentById(index: number, item: Medicament): number {
    return item.id!;
  }

  /*   validation(): boolean {
      if (
        this.infosMedicamentEligible.l === undefined ||
        this.infosMedicamentEligible.code === null ||
        this.infosMedicamentEligible.code?.trim() === ''
      ) {
        return false;
      }
      if (
        this.infosMedicamentEligible.libelle === undefined ||
        this.infosMedicamentEligible.libelle === null ||
        this.infosMedicamentEligible.libelle?.trim() === ''
      ) {
        return false;
      }
      if (
        this.infosMedicamentEligible.forfaitChoisis?.length === undefined ||
        this.infosMedicamentEligible.forfaitChoisis?.length === null ||
        this.infosMedicamentEligible.forfaitChoisis?.length === 0
      ) {
        return false;
      }
      this.infosMedicamentEligible.code = this.infosMedicamentEligible.code?.trim();
      this.infosMedicamentEligible.libelle = this.infosMedicamentEligible.libelle?.trim();
      return true;
    }*/

  loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.medicamentEligibleService
      .queryMedicaments({
        // page: pageToLoad - 1,
        size: 300,
        // size: 5,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IMedicament[]>) => {
          this.isLoading = false;
          console.log('res. body', res.body);
          if (res.body) {
            this.medicaments = res.body;
          }
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.initMessage();
    this.infosMedicamentEligible = new InfosMedicamentEligible();
    this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
    this.structureId = this.stateStorageService.getUserInfos().idStructure;
    this.infosMedicamentEligible.typeAssureurId = this.typeStructureId;
    this.infosMedicamentEligible.gestionnaireId = this.structureId;
    this.activatedRoute.data.subscribe(({ medicamentEligible }) => {
      this.updateForm(medicamentEligible);
      this.medicamentEligible = medicamentEligible;
      this.infosMedicamentEligible = medicamentEligible;
      if (medicamentEligible.id !== undefined && medicamentEligible.id !== null) {
        console.log('this.medicamentEligiblemod', this.medicamentEligible);
        this.title = ' Modification du  médicament éligible: ';
      } else {
        this.title = " Ajout d'un nouveau médicament éligible";
        console.log('this.medicamentEligibleadd', this.medicamentEligible);
        this.handleNavigation();
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const medicamentEligible = this.createFromForm();
    if (medicamentEligible.id !== undefined) {
      console.log('dans le if');
      this.infosMedicamentEligible.gestionnaireId = this.stateStorageService.getUserInfos().idStructure;
      this.infosMedicamentEligible.typeAssureurId = this.stateStorageService.getUserInfos().idTypeStructure;
      this.infosMedicamentEligible.medicamentId = this.infosMedicamentEligible.medicament?.id;
      console.log('this.infosMedicamentEligibleupdate', this.infosMedicamentEligible);
      this.subscribeToSaveResponse(this.medicamentEligibleService.update(this.infosMedicamentEligible));
    } else {
      this.infosMedicamentEligible.gestionnaireId = this.stateStorageService.getUserInfos().idStructure;
      this.infosMedicamentEligible.typeAssureurId = this.stateStorageService.getUserInfos().idTypeStructure;
      this.infosMedicamentEligible.medicamentId = this.infosMedicamentEligible.medicament?.id;
      this.subscribeToSaveResponse(this.medicamentEligibleService.create(this.infosMedicamentEligible));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IMedicamentEligible>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(medicamentEligible: IMedicamentEligible): void {
    this.editForm.patchValue({
      id: medicamentEligible.id,
      medicamentId: medicamentEligible.medicamentId,
      typeAssureurId: medicamentEligible.typeAssureurId,
      gestionnaireId: medicamentEligible.gestionnaireId,
      eligible: medicamentEligible.eligible,
    });
  }

  protected createFromForm(): IMedicamentEligible {
    return {
      ...new MedicamentEligible(),
      id: this.editForm.get(['id'])!.value,
      medicamentId: this.editForm.get(['medicamentId'])!.value,
      typeAssureurId: this.editForm.get(['typeAssureurId'])!.value,
      gestionnaireId: this.editForm.get(['gestionnaireId'])!.value,
      eligible: this.editForm.get(['eligible'])!.value,
    };
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const defaultSort = 'id,asc';
      const sort = defaultSort.split(',');
      // const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber);
      }
    });
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
