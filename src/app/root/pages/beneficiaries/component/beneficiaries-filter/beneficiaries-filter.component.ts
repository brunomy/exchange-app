import { Component, OnInit, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-beneficiaries-filter',
  templateUrl: './beneficiaries-filter.component.html',
  styleUrls: ['./beneficiaries-filter.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class BeneficiariesFilterComponent implements OnInit {

  public filtro_open: boolean = false;
  @Input() title;

  constructor() { }

  ngOnInit() {}

  open_filtro(){
    this.filtro_open = !this.filtro_open;
  }
}
