import { Component, Input } from '@angular/core';
import { FlowbiteService } from '../../../Core/services/flowbite/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TransService } from '../../../Core/services/translate/trans.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink , RouterLinkActive ,TranslateModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent {
  @Input() showLink:boolean=false;
  constructor(private flowbiteService: FlowbiteService, private translate: TranslateService) {}

  switchLang(lang: string) {
    this.translate.use(lang);
  }
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
