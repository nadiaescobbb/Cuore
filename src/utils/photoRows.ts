/**
 * Las fotos van en tiras de cuatro lugares, sin huecos. Se alternan filas con
 * una foto ancha y filas de cuatro; las que sobran al final van de a dos.
 */
function buildRows(total: number, startsWide: boolean) {
  const rows: string[][] = [];
  let left = total;
  let wideFirst = startsWide;

  while (left > 0) {
    const previous = rows.at(-1);

    if (left === 1) {
      rows.push(["single"]);
      left = 0;
    } else if (left === 2) {
      rows.push(["half", "half"]);
      left = 0;
    } else if (left === 4 || (left > 5 && previous?.length === 3)) {
      rows.push(["", "", "", ""]);
      left -= 4;
    } else {
      rows.push(wideFirst ? ["wide", "", ""] : ["", "", "wide"]);
      wideFirst = !wideFirst;
      left -= 3;
    }
  }

  return rows;
}

/**
 * Lugar de cada foto: su ancho y si abre la fila. La primera fila arranca con
 * la foto ancha, salvo que se pida al final.
 */
export function photoSlots(total: number, startsWide = true) {
  return buildRows(total, startsWide).flatMap((row) =>
    row.map((size, index) => ({ size, startsRow: index === 0 })),
  );
}
