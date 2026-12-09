'use strict';

const tbl = document.querySelector('table');
const rows = [...tbl.rows];

for (const row of rows) {
  const lastCell = row.cells[row.cells.length - 1];
  const copyCell = row.cells[1].cloneNode(true);

  row.insertBefore(copyCell, lastCell);
}
