import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-add-voucher',
  templateUrl: './add-voucher.component.html',
  styleUrls: ['./add-voucher.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AddVoucherComponent implements OnInit {

  constructor(public global: GlobalService) { }

  ngOnInit() {
    this.global.menu_hide = true;
    this.global.menu_mobile_hide = true;
  }

}
