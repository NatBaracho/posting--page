// O restante do código (seletores e funções auxiliares) continua igual!

formPost.addEventListener('submit', function(event) {
    // 2.3 Prevenir comportamento padrão
    event.preventDefault();

    // Inicia o estado de loading (UX Profissional)
    alternarCarregamento(true);

    // 2.4.1 A estrutura exata do objeto exigida
    const data = {
        title: tituloInput.value,
        body: conteudoInput.value,
        userId: 1
    };

    // Configurações exatas do fetch
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    .then(function(response) {
        // Primeiro then: verifica se deu certo e converte para json
        if (!response.ok) throw new Error("Erro na requisição");
        return response.json(); 
    })
    .then(function(json) {
        // SEGUNDO THEN: Onde ocorre a nossa mágica :)
        renderizadorTitulo.innerHTML = json.title;
        renderizadorConteudo.innerHTML = json.body;
        
        // Mantendo os bônus da versão profissional
        feedContainer.style.display = 'block';
        exibirNotificacao("Post publicado com sucesso!", "success");
        formPost.reset();
        tituloInput.focus();
    })
    .catch(function(error) {
        // Captura de erros
        console.error("Erro na comunicação com a API:", error);
        exibirNotificacao("Não foi possível publicar. Tente novamente.", "error");
    })
    .finally(function() {
        // Desliga o loading no final de tudo
        alternarCarregamento(false);
    });
});