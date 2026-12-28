// Navidad se ve en el menú y en el pie hasta el 31 de diciembre inclusive,
// hora argentina. Para la próxima temporada alcanza con cambiar esta fecha.
const CHRISTMAS_END = new Date("2027-01-01T00:00:00-03:00");

export const isChristmasSeason = Date.now() < CHRISTMAS_END.getTime();
