import { Component, OnInit, ViewEncapsulation, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-beneficiary',
  templateUrl: './beneficiary.component.html',
  styleUrls: ['./beneficiary.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class BeneficiaryComponent implements OnInit {

  @Output() resposta = new EventEmitter();

  public open: Boolean = false;

  constructor() { }

  ngOnInit() {}

  open_edit(){
    this.open = true;
  }

  close_edit(resposta) {
    this.open = resposta;
  }

  mudar_page(i) {
    this.resposta.emit(i);
  }
}
