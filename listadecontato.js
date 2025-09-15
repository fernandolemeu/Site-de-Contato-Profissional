const carregarContatos = () =>// Função para carregar contatos do localStorage e exibi-los na tabela
{
    const contatos = JSON.parse(localStorage.getItem('contatos')) || [];// Recupera contatos do localStorage ou inicializa um array vazio
    const tabela = document.getElementById('tabela-contatos').getElementsByTagName('tbody')[0];// Seleciona o corpo da tabela
    if(contatos.length === 0){
        return;
    }// Se não houver contatos, sai da função

    // Limpa a tabela antes de carregar os contatos

    tabela.innerHTML = '';// Limpa o corpo da tabela

    // Adiciona cada contato como uma nova linha na tabela

    for (let i = 0; i < contatos.length; i++) {
        let contato = contatos[i];

        const novaLinha = tabela.insertRow();// Cria uma nova linha na tabela
        
        const cellNome = novaLinha.insertCell(0);
        const cellEmail = novaLinha.insertCell(1);
        const cellMensagem = novaLinha.insertCell(2);
        
        cellNome.innerText = contato.nome;// Preenche as células com os dados do contato
        cellEmail.innerText = contato.email;
        cellMensagem.innerText = contato.mensagem;
    }// Fecha o loop for
}

carregarContatos();// Chama a função para carregar os contatos ao carregar a página