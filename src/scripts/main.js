'use strict';

// tbody -> copy 2nd element -> insert it before last

const table = document.querySelector('table');

for (const row of table.rows) {
  const last = row.cells[row.cells.length - 1];
  const newCell = document.createElement(last.tagName);

  newCell.textContent = last.textContent;
  last.textContent = row.cells[1].textContent;
  last.after(newCell);
}
