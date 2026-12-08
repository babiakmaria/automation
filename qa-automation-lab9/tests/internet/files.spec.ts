import { test, expect } from './fixtures';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Проєкт оголошено як ES-модуль, тому __dirname обчислюється з import.meta.url
const __dirname = path.dirname(fileURLToPath(import.meta.url));

test.describe('Файлові операції', () => {
  test('вивантаження файлу на сервер', async ({ uploadPage }) => {
    await uploadPage.upload(path.join(__dirname, 'files', 'upload-sample.txt'));

    await expect(uploadPage.uploadedFiles).toHaveText('upload-sample.txt');
  });

  test('завантаження файлу зі сторінки', async ({ downloadPage }, testInfo) => {
    const download = await downloadPage.downloadFirst();
    expect(download.suggestedFilename()).toBeTruthy();

    const target = path.join(testInfo.outputDir, download.suggestedFilename());
    await download.saveAs(target);

    expect(fs.existsSync(target)).toBe(true);
    expect(fs.statSync(target).size).toBeGreaterThan(0);
  });
});
