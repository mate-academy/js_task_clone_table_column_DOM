'use strict';

// write your code here

const table = document.querySelector('table');

for (const row of table.rows) {
  const cloned = row.cells[1].cloneNode(true);

  row.cells[row.cells.length - 1].before(cloned);
}
