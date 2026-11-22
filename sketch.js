var order = 10;
var ngrams = {};
var lines;
var txt;
var button;

function preload() {
  lines = loadStrings("hopkins.txt");
}

function setup() {
  noCanvas();
  txt = lines.join(" ").toLowerCase().replace(/[^a-z'\s]/g, "");

  for (var i = 0; i < txt.length - order; i++) {
    var gram = txt.substring(i, i + order);
    if (!ngrams[gram]) ngrams[gram] = [];
    ngrams[gram].push(txt.charAt(i + order));
  }

  button = createButton("generate");
  button.mousePressed(markovIt);
}

function markovIt() {
  var r1 = random(0, txt.length - order)
  var currentGram = txt.substring(r1, r1 + order);
  var result = currentGram;

  for (var i = 0; i < 30; i++) {
    var possibilities = ngrams[currentGram];
    if (!possibilities) break;
    result += random(possibilities);
    var len = result.length
    currentGram = result.substring(len - order, len);
  }
  createP(result);
}