var C=  Number(prompt("digite o valor  "))

var i= Number(prompt("digite o valor"))

var t = Number(prompt("digite o valor"))

var resultado = (C *(1 + i ** t ))

console.log(resultado.toFixed(2));
console.log(resultado.toLocaleString('pt-BR',{style: 'currency', currency: 'BRL'}));