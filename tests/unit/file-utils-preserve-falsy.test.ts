import { mkdtemp, rm } from 'fs/promises';
import { tmpdir } from 'os';
import { join } from 'path';
import ExcelJS from 'exceljs';
import { readFileContent } from '../../src/utils/file-utils';

test('small XLSX reads preserve zero and false without filling blanks', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'excel-mcp-falsy-'));
  try {
    const file = join(dir, 'values.xlsx');
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Values');
    sheet.addRow(['number', 'boolean', 'blank', 'text']);
    sheet.addRow([0, false, null, 'kept']);
    await workbook.xlsx.writeFile(file);

    expect(await readFileContent(file)).toEqual([
      ['number', 'boolean', 'blank', 'text'],
      [0, false, '', 'kept'],
    ]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
