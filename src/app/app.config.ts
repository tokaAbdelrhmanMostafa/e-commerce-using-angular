import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader, TRANSLATE_HTTP_LOADER_CONFIG } from '@ngx-translate/http-loader';
import { headerInterceptor } from './Core/interpreter/header/header.interceptor';
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
// Import library module
import { NgxSpinnerModule } from "ngx-spinner";
import { looaderInterceptor } from './Core/interpreter/looder/looader.interceptor';
import { errorInterceptor } from './Core/interpreter/error/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
      BrowserAnimationsModule,
    NgxSpinnerModule,
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([headerInterceptor , looaderInterceptor,errorInterceptor])),
    provideAnimations(),
    provideToastr(),

    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useClass: TranslateHttpLoader   // 👈 مباشرة من غير Factory
        }
      })
    ),

    {
      provide: TRANSLATE_HTTP_LOADER_CONFIG,
      useValue: {
        prefix: './project-assets/I18N/',
        suffix: '.json'
      }
    }
  ]
};
