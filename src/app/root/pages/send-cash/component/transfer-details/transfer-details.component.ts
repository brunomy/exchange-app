import { Component, OnInit, ViewEncapsulation, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-transfer-details',
  templateUrl: './transfer-details.component.html',
  styleUrls: ['./transfer-details.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TransferDetailsComponent implements OnInit {

  @Output() resposta = new EventEmitter();

  public tipo_pagamento = '1';

  constructor() { }

  ngOnInit() {}

  mudar_page(i) {
    this.resposta.emit(i);
  }
}
