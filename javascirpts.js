
function showMessage(game) {
    alert(game + " oyununu yakında ekleyeceğiz!");
}

function checkAnswer() {
    const answer = document
        .getElementById("answer")
        .value.trim()
        .toLocaleLowerCase("tr-TR");

    const result = document.getElementById("result");

    if (answer === "jüpiter") {
        result.textContent = "🎉 Tebrikler! Doğru cevap!";
        result.style.color = "green";
    } else if (answer === "") {
        result.textContent = "Lütfen bir cevap yaz!";
        result.style.color = "orange";
    } else {
        result.textContent = "Tekrar dene! Yanlış cevap.";
        result.style.color = "red";
    }
}
