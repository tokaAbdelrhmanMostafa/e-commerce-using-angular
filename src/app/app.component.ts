import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerService, NgxSpinnerComponent } from "ngx-spinner";
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private translate: TranslateService) {
  translate.addLangs(['en', 'ar']);
  translate.setDefaultLang('en');   // still fine to use
  translate.use('en');

  // NEW way: fallback
  translate.setFallbackLang('en');
}

  title = 'ecommerace';
  
}
