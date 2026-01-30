import { Component, OnInit, ViewEncapsulation, Input, EventEmitter, Output } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-edit-beneficiaries',
  templateUrl: './edit-beneficiaries.component.html',
  styleUrls: ['./edit-beneficiaries.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class EditBeneficiariesComponent implements OnInit {
  @Output() resposta = new EventEmitter();

  @Input() title;

  public pais = 'br';

  constructor(public global: GlobalService) { }

  ngOnInit() {
    this.global.menu_hide = true;
    this.global.menu_mobile_hide = true;
  }

  salvar() {
    this.resposta.emit(false);
    this.global.menu_hide = false;
    this.global.menu_mobile_hide = false;
  }
  cancelar() {
    this.resposta.emit(false);
    this.global.menu_hide = false;
    this.global.menu_mobile_hide = false;
  }
}
