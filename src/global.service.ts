import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  public menu: Boolean = true;
  public menu_hide: Boolean = false;
  public menu_mobile_hide: Boolean = false;
  public lastpage = '/app/home';

  constructor() { }
}
