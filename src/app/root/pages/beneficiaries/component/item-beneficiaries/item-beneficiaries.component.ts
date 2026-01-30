import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-item-beneficiaries',
  templateUrl: './item-beneficiaries.component.html',
  styleUrls: ['./item-beneficiaries.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ItemBeneficiariesComponent implements OnInit {

  public open: Boolean = false;

  public bandeira = 'br';

  constructor() { }

  ngOnInit() {}

  open_edit(){
    this.open = true;
  }

  close_edit(resposta) {
    this.open = resposta;
  }
}
