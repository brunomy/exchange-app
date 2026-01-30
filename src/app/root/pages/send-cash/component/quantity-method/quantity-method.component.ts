import { Component, OnInit, ViewEncapsulation, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-quantity-method',
  templateUrl: './quantity-method.component.html',
  styleUrls: ['./quantity-method.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class QuantityMethodComponent implements OnInit {

  @Output() resposta = new EventEmitter();

  public bandeira_1 = 'brl';
  public bandeira_2 = 'usd';

  constructor() { }

  ngOnInit() {}

  mudar_page(i) {
    this.resposta.emit(i);
  }
}
