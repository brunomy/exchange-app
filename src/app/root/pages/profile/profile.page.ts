import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ProfilePage implements OnInit {

  public aba = 1;

  constructor(public global: GlobalService) { }

  ngOnInit() {
  }

  change_aba(i){
    this.aba = i;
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
