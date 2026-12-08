import { test, expect } from './fixtures';

test.describe('Елементи форм', () => {
  test('вибір значення у випадному списку', async ({ dropdownPage }) => {
    await dropdownPage.choose('2');

    await expect(dropdownPage.select).toHaveValue('2');
    await expect(dropdownPage.selectedOption).toHaveText('Option 2');
  });

  test('керування станом прапорців', async ({ checkboxesPage }) => {
    await expect(checkboxesPage.boxes).toHaveCount(2);

    await checkboxesPage.setChecked(0, true);
    await checkboxesPage.setChecked(1, false);

    await expect(checkboxesPage.box(0)).toBeChecked();
    await expect(checkboxesPage.box(1)).not.toBeChecked();
  });

  test('переміщення повзунка клавіатурою', async ({ sliderPage }) => {
    await sliderPage.moveRight(3);

    await expect(sliderPage.value).toHaveText('1.5');
  });
});
