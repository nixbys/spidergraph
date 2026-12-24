// On phones, doc-page.css shows each table row as a stacked card. Each cell
// needs its column's name for that, so this copies the header text onto every
// body cell as data-label at build time. Cells under an empty header get none.

// Header text as a safe attribute value. Tags are removed until none are left
// (one pass can leave a new tag behind), any stray < or > is dropped, and
// entities from marked (&amp;, &quot;) are kept as they are: they are already
// valid inside an attribute, so nothing is decoded and escaped twice.
function strip(html: string): string {
  let text = html;
  let previous;
  do {
    previous = text;
    text = text.replace(/<[^<>]*>/g, '');
  } while (text !== previous);
  return text.replace(/[<>]/g, '').replace(/"/g, '&quot;').trim();
}

export function labelTableCells(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (table, inner: string) => {
    const head = inner.match(/<thead>([\s\S]*?)<\/thead>/);
    if (!head) return table;
    const labels = [...head[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(
      (m) => strip(m[1]),
    );
    const body = inner.replace(
      /<tr>([\s\S]*?)<\/tr>/g,
      (row, cells: string) => {
        if (/<th[\s>]/.test(cells)) return row;
        let i = 0;
        return (
          '<tr>' +
          cells.replace(/<td([^>]*)>/g, (_td, attrs: string) => {
            const label = labels[i++];
            return label
              ? `<td${attrs} data-label="${label}">`
              : `<td${attrs}>`;
          }) +
          '</tr>'
        );
      },
    );
    return `<table>${body}</table>`;
  });
}
