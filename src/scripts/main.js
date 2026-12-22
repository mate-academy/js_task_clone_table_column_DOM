'use strict';

// tbody -> copy 2nd element -> insert it before last

const table = document.querySelector('table');

for (const row of table.rows) {
  const clone = row.cells[1].cloneNode(true);
  const last = row.cells[row.cells.length - 1];

  last.before(clone);
}
