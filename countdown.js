function minutesDepuisLundi(date) {
  const jour = date.getDay(); // 0 dim, 1 lun, ... 5 ven, 6 sam
  return ((jour + 6) % 7) * 1440 + date.getHours() * 60 + date.getMinutes();
}

const FIN_VENDREDI = 4 * 1440 + 18 * 60; // vendredi 18:00

function versLeWeekEnd(date = new Date()) {
  const jour = date.getDay();
  if (jour === 0 || jour === 6) return "C'est le week-end 🎉";
  if (jour === 5 && minutesDepuisLundi(date) >= FIN_VENDREDI) return "C'est le week-end 🎉";
  const restant = FIN_VENDREDI - minutesDepuisLundi(date);
  const j = Math.floor(restant / 1440);
  const h = Math.floor((restant % 1440) / 60);
  const m = restant % 60;
  return `Encore ${j}j ${h}h ${m}min avant le week-end. Courage. (littéralement, on a compté pour toi)`;
}

module.exports = { versLeWeekEnd, minutesDepuisLundi };

if (require.main === module) console.log(versLeWeekEnd());
