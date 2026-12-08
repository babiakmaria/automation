import { type Page, type Locator } from '@playwright/test';

export class DropdownPage {
  readonly select: Locator;
  readonly selectedOption: Locator;

  constructor(private readonly page: Page) {
    this.select = page.locator('#dropdown');
    this.selectedOption = this.select.locator('option:checked');
  }

  async open(): Promise<void> {
    await this.page.goto('/dropdown');
  }

  async choose(value: string): Promise<void> {
    await this.select.selectOption(value);
  }
}

export class CheckboxesPage {
  readonly boxes: Locator;

  constructor(private readonly page: Page) {
    this.boxes = page.locator('#checkboxes input[type="checkbox"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/checkboxes');
  }

  box(index: number): Locator {
    return this.boxes.nth(index);
  }

  async setChecked(index: number, checked: boolean): Promise<void> {
    await this.box(index).setChecked(checked);
  }
}

export class SliderPage {
  readonly value: Locator;
  private readonly slider: Locator;

  constructor(private readonly page: Page) {
    this.value = page.locator('#range');
    this.slider = page.locator('input[type="range"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/horizontal_slider');
  }

  async moveRight(steps: number): Promise<void> {
    await this.slider.focus();
    for (let i = 0; i < steps; i++) {
      await this.slider.press('ArrowRight');
    }
  }
}
