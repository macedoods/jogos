// enquanto (while)
//let numero = 10;
//while (numero > 6) {
//    alert(numero > 6)
//    numero = Number(prompt("Digite outro numero:"));
// }
//alert('Reprovado');

// sorveteria gelada
let continuar = 's'
let pedido = '-- Pedido de sorvete --- \n'

while (continuar === 's') {
    let novo = prompt("Digite o sabor do sorvete:");
    pedido = pedido + "\n" + novo 
    continuar = prompt("Continuar? (s/n)");
    alert("Seu pedido: " + pedido);

}