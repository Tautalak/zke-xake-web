// Next Tautalak Series edition: the first Sunday of each month, from the first edition on.
// The static text in the page stays as the fallback; this only replaces that line with the countdown.
const el = document.querySelector("[data-countdown]");
if (el) {
  const first = new Date(el.dataset.countdown + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const firstSunday = (y, m) => {
    const d = new Date(y, m, 1);
    d.setDate(1 + ((7 - d.getDay()) % 7));
    return d;
  };
  let next = first;
  if (today > first) {
    next = firstSunday(today.getFullYear(), today.getMonth());
    if (next < today) next = firstSunday(today.getFullYear(), today.getMonth() + 1);
  }
  // The series ends in summer (data-until): after that, say nothing rather than guess
  const over = el.dataset.until && next > new Date(el.dataset.until + "T00:00:00");
  const days = Math.round((next - today) / 864e5);
  const lang = document.documentElement.lang;
  // Spelled out by hand: not every browser ships Basque date names.
  const N = {
    eu: { d: ["igandea", "astelehena", "asteartea", "asteazkena", "osteguna", "ostirala", "larunbata"],
          m: ["urtarrilak", "otsailak", "martxoak", "apirilak", "maiatzak", "ekainak", "uztailak", "abuztuak", "irailak", "urriak", "azaroak", "abenduak"] },
    es: { d: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
          m: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"] },
  }[lang === "eu" ? "eu" : "es"];
  const date = lang === "eu"
    ? `${N.d[next.getDay()]}, ${N.m[next.getMonth()]} ${next.getDate()}`
    : `${N.d[next.getDay()]} ${next.getDate()} de ${N.m[next.getMonth()]}`;
  const [many, todayTxt, tomorrow] = el.dataset.fmt.split("|");
  el.textContent = (days === 0 ? todayTxt : days === 1 ? tomorrow : many).replace("{d}", date).replace("{n}", days);
  el.hidden = Boolean(over);
}
