import { GlobalService } from 'src/global.service';
import { Component, OnInit, ViewEncapsulation, Input } from '@angular/core';

@Component({
  selector: 'app-transactions-item',
  templateUrl: './transactions-item.component.html',
  styleUrls: ['./transactions-item.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class TransactionsItemComponent implements OnInit {
  
  @Input() warning: Boolean;
  public open: Boolean = false;
  @Input() status = 'pendente';

  constructor(public global: GlobalService) { }

  ngOnInit() {}

  openDropdown(){
    this.open = !this.open;
    this.global.menu_hide = true;
    this.global.menu_mobile_hide = true;
  }

  close_edit(resposta) {
    this.open = resposta;
    this.global.menu_hide = false;
    this.global.menu_mobile_hide = false;
  }

}
