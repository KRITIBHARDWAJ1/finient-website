/**
 * Table shape check for <DataTable>. A row with the wrong number of cells
 * would silently misalign labels in the stacked mobile layout, so it is a
 * build error instead.
 */
export function assertTableShape(columns: readonly unknown[], rows: readonly (readonly unknown[])[]): void {
  if (columns.length < 2) throw new RangeError("A table needs a row-header column and at least one data column.");
  rows.forEach((row, i) => {
    if (row.length !== columns.length) {
      throw new RangeError(`Row ${i + 1} has ${row.length} cells; expected ${columns.length}.`);
    }
  });
}
