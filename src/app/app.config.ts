import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, HttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import {
  ADMIN_API_BASE_URL,
  AdminApiAuthApiClient,
  AdminApiCategoryAdminApiClient,
  AdminApiColorAdminApiClient,
  AdminApiOrderAdminApiClient,
  AdminApiOrderApiClient,
  AdminApiProductAdminApiClient,
  AdminApiSizeAdminApiClient,
  AdminApiTokenApiClient,
  AdminApiUserAdminApiClient,
  AdminApiRoleAdminApiClient,
  AdminApiHomeApiClient

} from './services/admin-api.service.generated';
import { environment } from './../environments/environment';
import { TokenInterceptor } from './services/interceptors/token.interceptor';
import { GlobalHttpInterceptorService } from './services/interceptors/error-handler.interceptor';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { MessageService } from "primeng/api";
import { BrowserAnimationsModule  } from "@angular/platform-browser/animations";
import { LoggingInterceptor } from './services/interceptors/logging.interceptor';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './i18n/', '.json');
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    importProvidersFrom([
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: (createTranslateLoader),
          deps: [HttpClient]
        }
      })
    ]),
    provideRouter(routes),
    provideHttpClient(
      //withInterceptors([
      //  loggingInterceptor
      //])
      //,
      withInterceptorsFromDi()
    ),
    provideAnimationsAsync(),
    { provide: ADMIN_API_BASE_URL, useValue: environment.API_URL },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoggingInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: GlobalHttpInterceptorService,
      multi: true
    },
    AdminApiAuthApiClient,
    AdminApiTokenApiClient,
    AdminApiUserAdminApiClient,
    AdminApiCategoryAdminApiClient,
    AdminApiProductAdminApiClient,
    AdminApiColorAdminApiClient,
    AdminApiSizeAdminApiClient,
    AdminApiOrderAdminApiClient,
    AdminApiOrderApiClient,
    MessageService,
    AdminApiRoleAdminApiClient,
    AdminApiHomeApiClient,
    importProvidersFrom(BrowserAnimationsModule)
  ]
};
