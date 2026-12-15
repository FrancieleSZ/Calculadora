const botoes = document.querySelector('.botoes');
const expressao = document.getElementById('expressao');
const visor = document.getElementById('resultado');

const operacoes = { '+': 'somar', '-': 'subtrair', '*': 'multiplicar', '/': 'dividir' };

let primeiro = null;
let operador = null;
let novoNumero = true;

function limpar() {
    primeiro = null;
    operador = null;
    novoNumero = true;
    expressao.textContent = '';
    visor.textContent = '0';
}

function digitar(valor) {
    if (novoNumero || visor.textContent === 'Erro') {
        visor.textContent = '0';
        novoNumero = false;
    }
    if (valor === '.') {
        if (!visor.textContent.includes('.')) visor.textContent += '.';
    } else if (visor.textContent === '0') {
        visor.textContent = valor;
    } else {
        visor.textContent += valor;
    }
}

async function calcular() {
    if (operador === null || novoNumero) return;

    const segundo = Number(visor.textContent);
    const parametros = new URLSearchParams({ n1: primeiro, n2: segundo });
    const url = `/calculadora/${operacoes[operador]}?${parametros}`;

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error('Erro ' + resposta.status);

        const resultado = await resposta.json();
        expressao.textContent = `${primeiro} ${operador} ${segundo} =`;
        visor.textContent = resultado;
        operador = null;
        novoNumero = true;
    } catch (erro) {
        console.error(erro);
        limpar();
        visor.textContent = 'Erro';
    }
}

async function escolherOperador(valor) {
    await calcular();
    if (visor.textContent === 'Erro') return;

    primeiro = Number(visor.textContent);
    operador = valor;
    expressao.textContent = `${primeiro} ${operador}`;
    novoNumero = true;
}

botoes.addEventListener('click', (event) => {
    const botao = event.target.closest('button');
    if (!botao) return;

    const valor = botao.textContent.trim();

    if (/^[\d.]$/.test(valor)) digitar(valor);
    else if (valor in operacoes) escolherOperador(valor);
    else if (valor === '=') calcular();
    else if (valor === 'AC') limpar();
    else if (valor === 'DEL' && !novoNumero) visor.textContent = visor.textContent.slice(0, -1) || '0';
    else if (valor === '%' && visor.textContent !== 'Erro') visor.textContent = Number(visor.textContent) / 100;
});

limpar();