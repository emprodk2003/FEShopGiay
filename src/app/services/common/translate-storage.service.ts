import { Injectable } from '@angular/core';
const LANG_KEY = 'lang';
@Injectable({
  providedIn: 'root',
})
export class TranslateStorageService {
  constructor() { }

  public defaultLanguage() {
    return "vi";
  }

  public saveLang(lang: string): void {
    window.localStorage.removeItem(LANG_KEY);
    window.localStorage.setItem(LANG_KEY, lang);
  }

  public getLang(): string | null {
    return window.localStorage.getItem(LANG_KEY);
  }
}