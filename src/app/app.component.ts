import { AfterViewInit, Component, HostBinding, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import KTComponents from '../metronic/core/index';
import KTLayout from '../metronic/app/layouts/demo1';
import { PrimeNGConfig } from 'primeng/api';
import { TranslateStorageService } from './services/common/translate-storage.service';
import { ToastModule } from 'primeng/toast';
import { Lara } from 'primeng/themes/lara';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TranslateModule, ToastModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, AfterViewInit {
  [x: string]: any;
  @HostBinding('class') hostClass = 'flex grow';

  constructor(
    private translateService: TranslateService,
    private translateStorage: TranslateStorageService,
    private config: PrimeNGConfig
  ) {
    this.config.theme.set({
      preset: Lara,
      options: {
        darkModeSelector: '.dark',
    }
    });

    if (translateStorage.getLang() == null) {
      translateService.setDefaultLang(translateStorage.defaultLanguage());
      translateService.use(translateStorage.defaultLanguage());
      translateStorage.saveLang(translateStorage.defaultLanguage());
      translateService
        .get('primeng')
        .subscribe((res) => config.setTranslation(res));
    } else {
      translateService.use(translateStorage.getLang());
      translateService
        .get('primeng')
        .subscribe((res) => config.setTranslation(res));
    }
  }

  translate(lang: string) {
    this.translateService.use(lang);
    this.translateService
      .get('primeng')
      .subscribe((res) => this.config.setTranslation(res));
  }

  ngOnInit() {
    this.config.ripple.set(true);
    this.config.zIndex = {
      modal: 1100, // dialog, sidebar
      overlay: 1000, // dropdown, overlaypanel
      menu: 1000, // overlay menus
      tooltip: 1100, // tooltip
    };
  }

  ngAfterViewInit(): void {
    KTComponents.init();
    KTLayout.init();
  }
}
