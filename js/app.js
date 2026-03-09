// pegar o botao para ver quando o usuario clica nele

document.querySelector('#btnNumero').addEventListener('click', () => {
    let numeroSorteado = parseInt(Math.random() * 100);
let parImpar;
if (numeroSorteado % 2 === 0) {
    parImpar = 'O número é par'
} else {
    parImpar= 'O número é ímpar'
}



    document.querySelector('#divNumero').textContent = numeroSorteado;
    document.querySelector('#divResultado').textContent = parImpar;
    
})