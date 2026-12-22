// Lähtölaskenta: montako päivää hääpäivään on katsojan omassa ajassa.
{
  const nyt = new Date();
  const tanaan = Date.UTC(nyt.getFullYear(), nyt.getMonth(), nyt.getDate());
  const haat = Date.UTC(2028, 7, 12); // kuukaudet alkavat nollasta: 7 = elokuu
  const paivia = Math.round((haat - tanaan) / 86400000);

  const luku = document.getElementById("paivia");
  const teksti = document.getElementById("paivia-teksti");

  if (paivia > 0) {
    luku.textContent = paivia;
    teksti.textContent = paivia === 1 ? "päivä hääpäivään" : "päivää hääpäivään";
  } else if (paivia === 0) {
    luku.textContent = "Tänään";
    teksti.textContent = "on hääpäivä";
  } else {
    luku.textContent = "12.8.2028";
    teksti.textContent = "menimme naimisiin";
  }
}
