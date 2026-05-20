const oblicz = () => {
  const imie = document.querySelector("#imie").value;
  const plec = document.querySelector('input[name="plec"]:checked');
  const liczbaRat = Number(document.querySelector("#raty").value);
  const miasto = document.querySelector("#miasto").value;
  const kursReact = document.querySelector("#react");
  const kursJavaScript = document.querySelector("#javaScript");
  const wynik = document.querySelector("#wynik");

  let plecValue;
  if (plec) {
    plecValue = plec.value;
  } else {
    plecValue = "nie wybrano";
  }

  let kwota = 0;

  if (kursReact.checked) {
    kwota += 5000;
  }

  if (kursJavaScript.checked) {
    kwota += 3000;
  }

  const rata = kwota / liczbaRat;
  if (!liczbaRat || liczbaRat <= 0)
    return alert("Liczba rat musi być większa niż zero.");

  wynik.textContent = `Imie: ${imie}, jesteś ${plecValue}. Kurs odbędzie się w ${miasto}. Koszt całkowity: ${kwota} zł. Płacisz ${liczbaRat} rat po ${rata} zł miesięcznie.`;
};
const obliczBtn = document.querySelector("#oblicz");
obliczBtn.addEventListener("click", oblicz);
