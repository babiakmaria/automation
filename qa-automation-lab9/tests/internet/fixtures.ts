// Розширюємо набір фікстур Swag Labs, щоб успадкувати автоматичну
// фікстуру seedFaker; сторінкові фікстури відкривають свої сторінки
import { type Page } from '@playwright/test';
import { test as base, expect } from '../fixtures';
import { SecureLoginPage } from './pages/secure-login.page';
import { AlertsPage } from './pages/alerts.page';
import { DynamicLoadingPage } from './pages/dynamic-loading.page';
import { UploadPage } from './pages/upload.page';
import { DownloadPage } from './pages/download.page';
import { DropdownPage, CheckboxesPage, SliderPage } from './pages/form-controls.page';
import { TablesPage } from './pages/tables.page';
import { WindowsPage } from './pages/windows.page';
import { EditorPage } from './pages/editor.page';

type InternetPages = {
  secureLoginPage: SecureLoginPage;
  alertsPage: AlertsPage;
  dynamicLoadingPage: DynamicLoadingPage;
  uploadPage: UploadPage;
  downloadPage: DownloadPage;
  dropdownPage: DropdownPage;
  checkboxesPage: CheckboxesPage;
  sliderPage: SliderPage;
  tablesPage: TablesPage;
  windowsPage: WindowsPage;
  editorPage: EditorPage;
};

// Фабрика фікстури: створює сторінковий об'єкт і відкриває його сторінку
type Opened = { open(): Promise<void> };
const opened = <T extends Opened>(make: (page: Page) => T) =>
  async ({ page }: { page: Page }, use: (object: T) => Promise<void>) => {
    const object = make(page);
    await object.open();
    await use(object);
  };

export const test = base.extend<InternetPages>({
  secureLoginPage: opened((p) => new SecureLoginPage(p)),
  alertsPage: opened((p) => new AlertsPage(p)),
  dynamicLoadingPage: opened((p) => new DynamicLoadingPage(p)),
  uploadPage: opened((p) => new UploadPage(p)),
  downloadPage: opened((p) => new DownloadPage(p)),
  dropdownPage: opened((p) => new DropdownPage(p)),
  checkboxesPage: opened((p) => new CheckboxesPage(p)),
  sliderPage: opened((p) => new SliderPage(p)),
  tablesPage: opened((p) => new TablesPage(p)),
  windowsPage: opened((p) => new WindowsPage(p)),
  editorPage: opened((p) => new EditorPage(p)),
});

export { expect };
