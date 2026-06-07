let currentOperator = "";

function appendNumber(num) {
  document.getElementById("result").value += num;
}


function setOperator(op) {
  a = document.getElementById("result").value;
  currentOperator = op;
  document.getElementById("result").value = "";
}


function calculate() {
  b = document.getElementById("result").value;

  switch (currentOperator) {
    case '+':
      result = parseFloat(a) + parseFloat(b);
      document.getElementById("result").value = result;
      break;

    case '-':
      result = parseFloat(a) - parseFloat(b);
      document.getElementById("result").value = result;
      break;

    case '*':
      result = parseFloat(a) * parseFloat(b);
      document.getElementById("result").value = result;
      break;

    case '/':
      result = parseFloat(a) / parseFloat(b);
      document.getElementById("result").value = result;
      break;

    default:
      document.getElementById("result").value = "Invalid Operation";
  }
}

function clearDisplay() {
  document.getElementById("result").value = "";
  currentOperator = "";
}
