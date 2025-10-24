const x = document.getElementById("x");
const y = document.getElementById("y");
const m = document.getElementById("m");
const n = document.getElementById("n");

const resultContent = document.getElementById("result");

const submitButton = document.getElementById("submitButton");

submitButton.addEventListener("click", () => {
  const xValue = x.value || 0;
  const yValue = y.value || 0;
  const mValue = m.value || 0;
  const nValue = n.value || 0;
  const result =
    (Number(yValue) - Number(xValue)) / 2 - Number(mValue) + Number(nValue);
  resultContent.innerHTML = `FINAL: anh đưa em <b>${result}K</b>`;
});
