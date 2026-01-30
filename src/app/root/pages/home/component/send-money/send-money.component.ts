import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-send-money',
  templateUrl: './send-money.component.html',
  styleUrls: ['./send-money.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class SendMoneyComponent implements OnInit {

  public bandeira_1 = 'brl';
  public bandeira_2 = 'usd';
  
  constructor() { }

  ngOnInit() {}

}
