class Venda {
    constructor(id, nomeVendedor, valorVenda) {
        this.id = id;
        this.nomeVendedor = nomeVendedor;
        this.valorVenda = valorVenda;
        this.desconto = 10;
        this.valorComDesconto = this.calcularValorComDesconto();
        this.dataCadastro = new Date();
    }
    
    calcularValorComDesconto() {
        return this.valorVenda * (1 - this.desconto / 100);
    }
    
    getDataFormatada() {
        const data = new Date(this.dataCadastro);
        const dia = String(data.getDate()).padStart(2, '0');
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const ano = data.getFullYear();
        const horas = String(data.getHours()).padStart(2, '0');
        const minutos = String(data.getMinutes()).padStart(2, '0');
        const segundos = String(data.getSeconds()).padStart(2, '0');
        
        return `${dia}/${mes}/${ano} ${horas}:${minutos}:${segundos}`;
    }
    
    formatarValor(valor) {
        return `R$ ${valor.toFixed(2).replace('.', ',')}`;
    }
}

let vendas = [];
let proximoId = 1;

function atualizarTabela() {
    const corpoTabela = document.getElementById('corpoTabela');
    const infoDiv = document.getElementById('info');
    
    corpoTabela.innerHTML = '';
    
    if (vendas.length === 0) {
        corpoTabela.innerHTML = '<tr class="vazio"><td colspan="7">Nenhuma venda cadastrada</td></tr>';
        infoDiv.innerHTML = 'Total de vendas: 0';
        return;
    }
    
    vendas.forEach(venda => {
        const linha = document.createElement('tr');
        
        linha.innerHTML = `
            <td>${venda.id}</td>
            <td>${venda.nomeVendedor}</td>
            <td>${venda.formatarValor(venda.valorVenda)}</td>
            <td>${venda.desconto}%</td>
            <td>${venda.formatarValor(venda.valorComDesconto)}</td>
            <td>${venda.getDataFormatada()}</td>
            <td>
                <button class="btn-remover-individual" onclick="removerVenda(${venda.id})">
                    Remover
                </button>
            </td>
        `;
        
        corpoTabela.appendChild(linha);
    });
    
    infoDiv.innerHTML = `Total de vendas: ${vendas.length}`;
    
    console.log('Vendas cadastradas:', vendas);
}

function cadastrarVenda() {
    const nomeInput = document.getElementById('nomeVendedor');
    const valorInput = document.getElementById('valorVenda');
    
    const nomeVendedor = nomeInput.value.trim();
    const valorVenda = parseFloat(valorInput.value);
    
    if (nomeVendedor === '') {
        alert('Por favor, preencha o nome do vendedor!');
        nomeInput.focus();
        return;
    }
    
    if (isNaN(valorVenda) || valorVenda <= 0) {
        alert('Por favor, digite um valor de venda válido e maior que zero!');
        valorInput.focus();
        return;
    }
    
    const novaVenda = new Venda(proximoId, nomeVendedor, valorVenda);
    
    vendas.push(novaVenda);
    
    proximoId++;
    
    limparFormulario();
    
    atualizarTabela();
    
    alert('Venda cadastrada com sucesso!');
}

function removerVenda(id) {
    const indice = vendas.findIndex(venda => venda.id === id);
    
    if (indice === -1) {
        alert('Venda não encontrada!');
        return;
    }
    
    const vendaRemovida = vendas.splice(indice, 1)[0];
    
    atualizarTabela();
    
    alert(`Venda ID ${vendaRemovida.id} removida com sucesso!`);
}

function removerUltimaVenda() {
    if (vendas.length === 0) {
        alert('Não há vendas para remover!');
        return;
    }
    
    const vendaRemovida = vendas.pop();
    
    atualizarTabela();
    
    alert(`Última venda (ID ${vendaRemovida.id}) removida com sucesso!`);
}

function limparTodasVendas() {
    if (vendas.length === 0) {
        alert('Não há vendas para limpar!');
        return;
    }
    
    if (confirm(`Deseja realmente remover todas as ${vendas.length} vendas cadastradas?`)) {
        vendas = [];
        proximoId = 1;
        
        atualizarTabela();
        
        alert('Todas as vendas foram removidas!');
    }
}

function limparFormulario() {
    document.getElementById('nomeVendedor').value = '';
    document.getElementById('valorVenda').value = '';
    document.getElementById('nomeVendedor').focus();
}

document.addEventListener('DOMContentLoaded', function() {
    const nomeInput = document.getElementById('nomeVendedor');
    const valorInput = document.getElementById('valorVenda');
    
    nomeInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            valorInput.focus();
        }
    });
    
    valorInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            cadastrarVenda();
        }
    });
    
    nomeInput.focus();
    
    atualizarTabela();
});