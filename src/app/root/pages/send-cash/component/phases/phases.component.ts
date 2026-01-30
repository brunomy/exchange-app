import { Component, OnInit, ViewEncapsulation, Input } from '@angular/core';

@Component({
  selector: 'app-phases',
  templateUrl: './phases.component.html',
  styleUrls: ['./phases.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PhasesComponent implements OnInit {

  @Input() etapa;
  @Input() atual;

  constructor() { }

  ngOnInit() {
  }

}
