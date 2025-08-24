let btn = document.querySelector(".start");
let rest = document.querySelector(".rest");
let trun = 0;

let steps = [
  document.querySelector(".p1"),
  document.querySelector(".p2"),
  document.querySelector(".p3"),
  document.querySelector(".p4"),
  document.querySelector(".p5")
];

let operators = ["+", "-", "*", "/", "%"];
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

btn.addEventListener("click", () => {
  if (trun === 0) {
    btn.textContent = "NEXT";
  }

  if (trun < steps.length) {
    let n1 = numbers[Math.floor(Math.random() * numbers.length)];
    let n2 = numbers[Math.floor(Math.random() * numbers.length)];
    let op = operators[Math.floor(Math.random() * operators.length)];
    while (op === "/" && n2 === 0) {
  n2 = numbers[Math.floor(Math.random() * numbers.length)];
}
    let correct = eval(`${n1} ${op} ${n2}`);
    let userAnswer = prompt(`${n1} ${op} ${n2} = ?`);

    if (parseFloat(userAnswer) == correct) {
      steps[trun].style.backgroundColor = "green";
      steps[trun].style.color = "white";
      steps[trun].innerHTML = `<i class="fa-solid fa-check"></i>`;
      trun++;
    } else {
      steps[trun].style.backgroundColor = "red";
      steps[trun].style.color = "white";
      alert("Wrong answer! Try again.");
      trun = 0;
    }
  } else {
    alert("🎉 All steps completed!");
    btn.disabled = true;
  }
});

rest.addEventListener("click", () => {
    location.reload();
})