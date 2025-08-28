import { Component, OnInit } from '@angular/core';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-etats',
  templateUrl: './etats.component.html',
  styles: [],
})
export class EtatsComponent implements OnInit {
  id_structure_connect?: number;
  constructor(private stateStorageService: StateStorageService) {}

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure du user connecté
  }
}
