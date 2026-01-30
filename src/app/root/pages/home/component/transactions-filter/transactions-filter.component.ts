import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-transactions-filter',
  templateUrl: './transactions-filter.component.html',
  styleUrls: ['./transactions-filter.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class TransactionsFilterComponent implements OnInit {

  public filtro_open: boolean = false;

  constructor() { }

  ngOnInit() {}

  open_filtro(){
    this.filtro_open = !this.filtro_open;
  }
}
