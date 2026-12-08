import { type Page, type Locator } from '@playwright/test';
import { TableRow } from '../components/table-row.component';

export class TablesPage {
  readonly rows: Locator;
  private readonly lastNameHeader: Locator;

  constructor(private readonly page: Page) {
    const table = page.locator('#table1');
    this.rows = table.locator('tbody tr');
    this.lastNameHeader = table.locator('thead th').first();
  }

  async open(): Promise<void> {
    await this.page.goto('/tables');
    // allTextContents() не очікує, тому дочікуємося відображення рядків;
    // клас header заголовкам додає плагін tablesorter під час ініціалізації,
    // і лише після цього клік по заголовку сортує таблицю
    await this.rows.first().waitFor();
    await this.lastNameHeader.and(this.page.locator('.header')).waitFor();
  }

  row(text: string): TableRow {
    return new TableRow(this.rows.filter({ hasText: text }));
  }

  async sortByLastName(): Promise<void> {
    await this.lastNameHeader.click();
    // tablesorter сортує асинхронно і після завершення позначає заголовок
    // класом напрямку сортування
    await this.lastNameHeader
      .and(this.page.locator('.headerSortDown, .headerSortUp'))
      .waitFor();
  }

  async lastNames(): Promise<string[]> {
    return this.rows.locator('td:first-child').allTextContents();
  }

  async dues(): Promise<number[]> {
    const texts = await this.rows.locator('td:nth-child(4)').allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
