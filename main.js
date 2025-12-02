function add() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  ad = a + b;
  document.getElementById("res").value = ad;
}
function sous() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  ad = a - b;
  document.getElementById("res").value = ad;
}
function multi() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  ad = a * b;
  document.getElementById("res").value = ad;
}
function div() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  ad = a / b;
  document.getElementById("res").value = ad;
  if(b==0){
    alert("hela WARRAK BHIM A CHENTI ")
    document.writeln("<h1>men wa9teh n9smu 3LE 0 YA 7AYAWEN(A)</H1>")
  }
}
function maxii() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  if (a > b) {
    document.getElementById("res").value = a;
  }  else if (b>a) {
    document.getElementById("res").value = b;
  }
}
function minii() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  if (a < b) {
    document.getElementById("res").value = a;
  } else {
    document.getElementById("res").value = b;
  }
}
function pui() {
  a = Number(document.getElementById("nb1").value);
  b = Number(document.getElementById("nb2").value);
  ad = a ** b;
  document.getElementById("res").value = ad;
}
