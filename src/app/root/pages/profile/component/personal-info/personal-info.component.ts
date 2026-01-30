import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-personal-info',
  templateUrl: './personal-info.component.html',
  styleUrls: ['./personal-info.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PersonalInfoComponent implements OnInit {

  public file = "";
  public avatar = "";

  constructor() { }

  ngOnInit() {}


  changeListener($event): void {
    let reader = new FileReader();

    this.file = $event.target.files[0];
    reader.onload = ($event:any) => { this.avatar = $event.target.result; }

    reader.readAsDataURL($event.target.files[0]);
  }
}
