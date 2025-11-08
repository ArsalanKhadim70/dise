var oneEl = document.getElementById("one1")
var twoEl = document.getElementById("one2")
var oneEl = document.getElementById("img1")
var twoEl = document.getElementById("img2")

var x = 0;
vary = 0

function main() {
    x = Math.ceil(Math.random() * 6);
    var imgsrc = "./img/" + x + ".png";
    img1.src = imgsrc
    var liEl = document.createElement("li")
    liEl.innerText = x
    uli.appendChild(liEl)
}

function main1() {
    y = Math.ceil(Math.random() * 6);
        var imgsrc = "./img/" + y + ".png";
    img2.src = imgsrc
    var liEl = document.createElement("li")
    liEl.innerText = y
    uli2.appendChild(liEl)
}


function result() {
    if (x > y) {
        alert("1ST VALUE IS WIN")
    }
    else if (y > x) {
        alert("2ST VALUE IS WIN")
    }
    else {
        alert("BOTH VALUE ARE SAME")
    }
}