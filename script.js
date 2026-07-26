const input = document.getElementById("input");
const set = document.getElementById("grid");
const reset = document.getElementById("reset");

let initialSquares = 16 * 16;

let initialBasis = Number((100 / 16).toFixed(2));

function SquareFactory() {
  const square = document.createElement("div");
  square.style.flex = `0 0 ${initialBasis}%`;
  square.classList.add("square");
  return square;
}

function ContainerFactory() {
  const newContainer = document.createElement("div");
  newContainer.id = "container";
  console.log(newContainer);
  document.body.appendChild(newContainer);
  return newContainer;
}

function SetSketch() {
  const container = document.getElementById("container");
  container.remove();
  const newContainer = ContainerFactory();
  for (let i = 0; i < initialSquares; i++) {
    const square = SquareFactory();
    newContainer.appendChild(square);

    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = "#0c0c0c";
    });
  }
}

function ResetSketch() {
  initialSquares = 16 * 16;
  initialBasis = Number((100 / 16).toFixed(2));
  SetSketch();
}

function settingUpGrid() {
  const value = input.value;

  if (value < 1 || value > 100) {
    alert("Digit a number between 1 and 100");
    input.value = "";
    return;
  }

  initialSquares = Number(value) * Number(value);

  initialBasis = Number(Number(100 / Number(value)).toFixed(2));

  SetSketch();
  input.value = "";
}

set.addEventListener("click", settingUpGrid);
reset.addEventListener("click", ResetSketch);
SetSketch();
