const oblicz = () => {
  const liczbaRat = Number(document.querySelector("#raty").value);
  const miasto = document.querySelector("#miasto").value;
  const kursReact = document.querySelector("#react");
  const kursJavaScript = document.querySelector("#javaScript");
  const wynik = document.querySelector("#wynik");

  let kwota = 0;

  if (kursReact.checked) {
    kwota += 5000;
  }

  if (kursJavaScript.checked) {
    kwota += 3000;
  }

  const rata = kwota / liczbaRat;
  if (!liczbaRat) return alert("Liczba rat musi być większa niż zero.");

  wynik.textContent = `Kurs odbędzie się w ${miasto}. Koszt całkowity: ${kwota} zł. Płacisz ${liczbaRat} rat po ${rata} zł miesięcznie.`;
};
const obliczBtn = document.querySelector("#oblicz");
obliczBtn.addEventListener("click", oblicz);
