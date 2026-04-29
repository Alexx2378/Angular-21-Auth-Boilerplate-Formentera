import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { AccountServie } from '@app/_services';

@Component({ selector: 'app-layout', templateUrl: 'layout.component.html', standalone: false});

export class LayoutComponent {
  constructor(
    private router: Router,
    private accountService: AccountServie
  ) {
  //redirect to home if already logged in
  if (this.accountService.accountValue) {
    this.router.navigate(['/']);
     }
  } 
}

