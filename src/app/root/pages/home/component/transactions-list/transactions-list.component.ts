import { Component, OnInit, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-transactions-list',
  templateUrl: './transactions-list.component.html',
  styleUrls: ['./transactions-list.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class TransactionsListComponent implements OnInit {

  @Input() titulo;
  @Input() warning: Boolean;
  @Input() lista;

  constructor() { }

  ngOnInit() {
  }
}
