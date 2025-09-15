const formulario = document.getElementById('contato');
// Função para registrar a mensagem no localStorage
const registarMensagem = (nome, email, mensagem) => {
    const contatos = JSON.parse(localStorage.getItem('contatos')) || []; // Recupera contatos existentes ou inicializa um array vazio
    const contato = { 
        "nome" : nome, 
        "email": email, 
        "mensagem": mensagem 
    };// Cria um novo objeto de contato
    contatos.push(contato);
    localStorage.setItem('contatos', JSON.stringify(contatos));// Salva o array atualizado no localStorage
}

if (formulario) {
    formulario.addEventListener('submit', function (event) {
        event.preventDefault();// Impede o envio padrão do formulário
        const nome = formulario.elements['nome'].value;
        const email = formulario.elements['email'].value;
        const mensagem = formulario.elements['mensagem'].value;
        registarMensagem(nome, email, mensagem);// Registra a mensagem no localStorage
        alert('Mensagem enviada com sucesso!');
        formulario.reset();// Reseta o formulário após o envio
    });
}