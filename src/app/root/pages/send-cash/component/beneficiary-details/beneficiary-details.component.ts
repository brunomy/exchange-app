import { Component, OnInit, ViewEncapsulation, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-beneficiary-details',
  templateUrl: './beneficiary-details.component.html',
  styleUrls: ['./beneficiary-details.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class BeneficiaryDetailsComponent implements OnInit {

  @Output() resposta = new EventEmitter();

  constructor() { }

  ngOnInit() {}

  mudar_atual(i) {
    this.resposta.emit(i);
  }
}
