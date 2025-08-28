import { Component, OnInit } from '@angular/core';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-bilan-actif',
  templateUrl: './bilan-actif.component.html',
  styleUrls: ['./bilan.scss'],
})
export class BilanActifComponent implements OnInit {
  id_structure_connect?: number;
  constructor(private stateStorageService: StateStorageService) {}

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure du user connecté
  }
}
