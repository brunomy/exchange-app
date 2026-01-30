import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-add-beneficiaries',
  templateUrl: './add-beneficiaries.component.html',
  styleUrls: ['./add-beneficiaries.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class AddBeneficiariesComponent implements OnInit {

  public open: Boolean = false;

  constructor() { }

  ngOnInit() {}

  open_edit(){
    this.open = true;
  }

  close_edit(resposta) {
    this.open = resposta;
  }
}
