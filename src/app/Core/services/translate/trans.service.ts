import { isPlatformBrowser } from '@angular/common';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class TransService {

  constructor(
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.translate.setDefaultLang('en');
      this.changedDictionary();
    }
  }

  changedDictionary() {
    let savedLang = localStorage.getItem('lang') || 'en'; // fallback
    this.translate.use(savedLang);

    if (savedLang === 'en') {
      document.documentElement.dir = 'ltr';
    } else {
      document.documentElement.dir = 'rtl';
    }
  }
}
