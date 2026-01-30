import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-my-vouchers',
  templateUrl: './my-vouchers.page.html',
  styleUrls: ['./my-vouchers.page.scss'],
  encapsulation: ViewEncapsulation.None
})
export class MyVouchersPage implements OnInit {

  constructor(public global: GlobalService) { }

  ngOnInit() {
  }

  logScrolling(event) {
    if (event.detail.scrollTop){
      this.global.menu_hide = true;
    }
    else{
      this.global.menu_hide = false;
    }
  }
}
