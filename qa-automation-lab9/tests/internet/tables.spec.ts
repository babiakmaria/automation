import { test, expect } from './fixtures';

test.describe('Таблиця даних', () => {
  test('таблиця містить очікувану кількість рядків', async ({ tablesPage }) => {
    await expect(tablesPage.rows).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ tablesPage }) => {
    const conway = tablesPage.row('Conway');

    await expect(conway.email).toHaveText('tconway@earthlink.net');
    await expect(conway.due).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ tablesPage }) => {
    await tablesPage.sortByLastName();

    const names = await tablesPage.lastNames();
    expect(names).toEqual([...names].sort());
  });

  test('сума значень стовпця відповідає очікуваній', async ({ tablesPage }) => {
    const total = (await tablesPage.dues()).reduce((sum, n) => sum + n, 0);

    // $50.00 + $51.00 + $100.00 + $50.00 = $251.00
    expect(total).toBeCloseTo(251.0, 2);
  });
});
