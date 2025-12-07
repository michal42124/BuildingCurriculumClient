import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  menuItems: any[];
  tabItems: any[];

  constructor() {
    this.menuItems = [

      {  icon: 'pi pi-search'},
      {  icon: 'pi pi-fw pi-user'},
      {  icon: 'pi pi-bell'}



    ];

    this.tabItems = [
      { label: 'Tab 1', icon: 'pi pi-fw pi-home' },
      { label: 'Tab 2', icon: 'pi pi-fw pi-calendar' },
      { label: 'Tab 3', icon: 'pi pi-fw pi-user' }
    ];
  }
}
