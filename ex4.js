let palavraSecreta = "abacaxi"
let tentativa = prompt("Digite a palavra secreta:")
while (tentativa !== palavraSecreta) {
    tentativa = prompt("Errado! Tente novamente:")
}
alert("Acertou!")