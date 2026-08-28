document.addEventListener("DOMContentLoaded", function() {
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        carregarProdutos();
    }
});

// Função para buscar no Java e montar a tabela
function carregarProdutos() {
    fetch('/produtos/listar')
        .then(response => response.json())
        .then(produtos => {
            const tbody = document.querySelector('#tabelaProdutos tbody');
            tbody.innerHTML = '';
            
            produtos.forEach(produto => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${produto.id}</td>
                    <td>${produto.nome}</td>
                    <td>R$ ${produto.valor}</td>
                    <td class="status">${produto.status}</td>
                    <td>
                        ${produto.status === 'Vendido' || produto.status === 'Vendido' 
                            ? `<button class="btn-vender" disabled style="background-color: #e6e6e6; color: #a6a6a6; cursor: not-allowed;">Indisponível</button>`
                            : `<button class="btn-vender" onclick="venderProduto(${produto.id}, this)">Vender</button>`
                        }
                    </td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error('Erro ao carregar produtos:', error));
}

// Função para enviar os dados do formulário para o Java salvar
function validarCadastro(event) {
    event.preventDefault();

    const nomeProduto = document.getElementById('nomeProduto').value;
    const valorProduto = document.getElementById('valorProduto').value;

    if (nomeProduto.trim() === '') {
        alert('Por favor, informe o nome do produto.');
        return; 
    }
    if (valorProduto === '' || valorProduto <= 0) {
        alert('O valor do produto deve ser maior que zero.');
        return; 
    }

    const produto = {
        nome: nomeProduto,
        valor: parseFloat(valorProduto),
        status: 'A Venda'
    };

    // Envia via POST para o Spring
    fetch('/produtos/cadastrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produto)
    }).then(() => {
        alert('Produto cadastrado com sucesso no Banco de Dados!');
        window.location.href = 'index.html';
    }).catch(error => console.error('Erro ao cadastrar:', error));
}

// Função para avisar o Java para mudar o status no banco
function venderProduto(id, botaoClicado) {
    fetch(`/produtos/vender/${id}`, { method: 'PUT' })
        .then(() => {
            const linha = botaoClicado.closest('tr');
            linha.querySelector('.status').textContent = 'Vendido';
            botaoClicado.textContent = 'Indisponível';
            botaoClicado.disabled = true;
            botaoClicado.style.backgroundColor = '#e6e6e6';
            botaoClicado.style.color = '#a6a6a6';
            botaoClicado.style.cursor = 'not-allowed';
        })
        .catch(error => console.error('Erro ao vender:', error));
}