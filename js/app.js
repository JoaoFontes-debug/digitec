let idDisciplinaAtual = null;

function carregarDados() {
    let dadosString = localStorage.getItem('meus_estudos');
    if (dadosString !== null) {
        return JSON.parse(dadosString);
    } else {
        return [];
    }
}

function salvarDados(listaDeDisciplinas) {
    let dadosString = JSON.stringify(listaDeDisciplinas);
    localStorage.setItem('meus_estudos', dadosString);
}

function novaDisciplina() {
    let nome = prompt("Digite o nome da nova disciplina:");
    
    if (nome === null || nome.trim() === "") {
        return;
    }

    let disciplinas = carregarDados();
    
    let novaDisciplina = {
        id: Date.now(),
        nome: nome,
        atividades: []
    };
    
    disciplinas.push(novaDisciplina);
    salvarDados(disciplinas);
    
    renderizarDisciplinas();
}

function deletarDisciplinaAtual() {
    if (idDisciplinaAtual === null) {
        return;
    }
    
    let confirmacao = confirm("Tem certeza que deseja excluir esta disciplina e todas as suas atividades?");
    
    if (confirmacao === true) {
        let disciplinas = carregarDados();
        let disciplinasRestantes = [];
        
        for (let i = 0; i < disciplinas.length; i++) {
            if (disciplinas[i].id !== idDisciplinaAtual) {
                disciplinasRestantes.push(disciplinas[i]);
            }
        }
        
        salvarDados(disciplinasRestantes);
        
        idDisciplinaAtual = null;
        document.getElementById('tela_vazia').style.display = 'flex';
        document.getElementById('tela_conteudo').style.display = 'none';
        
        renderizarDisciplinas();
    }
}

function abrirDisciplina(idEscolhido, elementoHtmlClicado) {
    idDisciplinaAtual = idEscolhido;
    
    let todosOsItens = document.querySelectorAll('.item_disciplina');
    for (let i = 0; i < todosOsItens.length; i++) {
        todosOsItens[i].classList.remove('disciplina_ativa');
    }
    
    elementoHtmlClicado.classList.add('disciplina_ativa');

    document.getElementById('tela_vazia').style.display = 'none';
    document.getElementById('tela_conteudo').style.display = 'block';

    atualizarTelaDisciplina();
}

function atualizarTelaDisciplina() {
    let disciplinas = carregarDados();
    let disciplinaEncontrada = null;
    
    for (let i = 0; i < disciplinas.length; i++) {
        if (disciplinas[i].id === idDisciplinaAtual) {
            disciplinaEncontrada = disciplinas[i];
            break;
        }
    }
    
    if (disciplinaEncontrada !== null) {
        document.getElementById('titulo_disciplina').innerText = disciplinaEncontrada.nome;
        
        let somaDasNotas = 0;
        let qtdAtividades = disciplinaEncontrada.atividades.length;
        
        for (let i = 0; i < qtdAtividades; i++) {
            somaDasNotas = somaDasNotas + disciplinaEncontrada.atividades[i].nota;
        }
        
        let media = 0;
        if (qtdAtividades > 0) {
            media = somaDasNotas / qtdAtividades;
        }
        
        document.getElementById('media_disciplina').innerText = "Média: " + media.toFixed(2);

        renderizarAtividades(disciplinaEncontrada.atividades);
    }
}

function abrirModalAtividade() {
    document.getElementById('modal_atividade').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal_atividade').style.display = 'none';
    document.getElementById('form_atividade').reset();
}

function salvarAtividade(event) {
    event.preventDefault(); 

    let disciplinas = carregarDados();
    let disciplinaEncontrada = null;

    for (let i = 0; i < disciplinas.length; i++) {
        if (disciplinas[i].id === idDisciplinaAtual) {
            disciplinaEncontrada = disciplinas[i];
            break;
        }
    }

    if (disciplinaEncontrada !== null) {
        let valorNome = document.getElementById('input_nome').value;
        let valorCategoria = document.getElementById('select_categoria').value;
        let valorPrioridade = document.getElementById('select_prioridade').value;
        let valorNota = document.getElementById('input_nota').value;
        let valorData = document.getElementById('input_data').value;

        let novaAtividade = {
            id: Date.now(),
            nome: valorNome,
            categoria: valorCategoria,
            prioridade: valorPrioridade,
            nota: parseFloat(valorNota),
            data: valorData
        };

        disciplinaEncontrada.atividades.push(novaAtividade);
        salvarDados(disciplinas);
        
        fecharModal();
        atualizarTelaDisciplina();
    }
}

function deletarAtividade(idAtividadeParaDeletar) {
    let confirmacao = confirm("Deseja deletar esta atividade?");
    
    if (confirmacao === true) {
        let disciplinas = carregarDados();
        let disciplinaEncontrada = null;

        for (let i = 0; i < disciplinas.length; i++) {
            if (disciplinas[i].id === idDisciplinaAtual) {
                disciplinaEncontrada = disciplinas[i];
                break;
            }
        }

        if (disciplinaEncontrada !== null) {
            let atividadesRestantes = [];
            
            for (let i = 0; i < disciplinaEncontrada.atividades.length; i++) {
                if (disciplinaEncontrada.atividades[i].id !== idAtividadeParaDeletar) {
                    atividadesRestantes.push(disciplinaEncontrada.atividades[i]);
                }
            }
            
            disciplinaEncontrada.atividades = atividadesRestantes;
            
            salvarDados(disciplinas);
            atualizarTelaDisciplina();
        }
    }
}

function renderizarDisciplinas() {
    let disciplinas = carregarDados();
    let elementoLista = document.getElementById('lista_disciplinas');
    
    elementoLista.innerHTML = ''; 

    for (let i = 0; i < disciplinas.length; i++) {
        let disc = disciplinas[i];
        
        let div = document.createElement('div');
        
        if (disc.id === idDisciplinaAtual) {
            div.className = 'item_disciplina disciplina_ativa';
        } else {
            div.className = 'item_disciplina';
        }
        
        div.innerText = disc.nome;
        
        div.onclick = function() { 
            abrirDisciplina(disc.id, div); 
        };
        
        elementoLista.appendChild(div);
    }
}

function renderizarAtividades(listaDeAtividades) {
    let elementoLista = document.getElementById('lista_atividades');
    elementoLista.innerHTML = ''; 

    if (listaDeAtividades.length === 0) {
        elementoLista.innerHTML = '<p style="color:#888;">Nenhuma atividade cadastrada nesta disciplina.</p>';
        return;
    }

    for (let i = 0; i < listaDeAtividades.length; i++) {
        let atv = listaDeAtividades[i];
        
        let objetoData = new Date(atv.data);
        let dataFormatada = objetoData.toLocaleDateString('pt-BR', {timeZone: 'UTC'});

        let htmlDoCard = `
            <div class="card_atividade prioridade_${atv.prioridade}">
                <div class="info_atividade">
                    <h4>${atv.nome}</h4>
                    <div class="detalhes_atividade">
                        <span> ${dataFormatada}</span>
                        <span> ${atv.categoria.toUpperCase()}</span>
                        <span> Prioridade: ${atv.prioridade}</span>
                    </div>
                </div>
                <div style="display: flex; gap: 20px; align-items: center;">
                    <div class="nota_atividade">Nota: ${atv.nota}</div>
                    <button class="btn_excluir_atividade" onclick="deletarAtividade(${atv.id})">X</button>
                </div>
            </div>
        `;
        
        elementoLista.innerHTML = elementoLista.innerHTML + htmlDoCard;
    }
}

window.onload = renderizarDisciplinas;