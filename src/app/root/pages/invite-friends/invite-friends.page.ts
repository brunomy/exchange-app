import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { GlobalService } from 'src/global.service';

@Component({
  selector: 'app-invite-friends',
  templateUrl: './invite-friends.page.html',
  styleUrls: ['./invite-friends.page.scss'],
  encapsulation: ViewEncapsulation.None
})
export class InviteFriendsPage implements OnInit {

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
