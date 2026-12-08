/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • 02/12/2026
   LABORATÓRIO PRÁTICO: INTRODUÇÃO AO DOM EM 4 BLOCOS
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: EXPLORANDO O DOM E SELEÇÃO ÚNICA (querySelector)
   ==========================================================================
   Atividade 1.1: Inspeção do Título Principal
   - Capture a tag <h1> principal da página em uma constante.
   - Exiba essa constante no Console (F12).

   Atividade 1.2: Captura do Card de Perfil
   - Capture os elementos #usuario-nome, #usuario-cargo e #usuario-status em
     constantes distintas.
   - Imprima os três elementos no Console para confirmar que nenhum retornou null.
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:

const titulo = document.querySelector('h1');
console.log(titulo);

const usuario1 = document.querySelector('#usuario-nome');
console.log(usuario1);

const usuario2 = document.querySelector('#usuario-cargo');
console.log(usuario2);

const usuario3 = document.querySelector('#usuario-status');
console.log(usuario3);




/* ==========================================================================
   BLOCO 2: LEITURA E ALTERAÇÃO DE TEXTOS (textContent)
   ==========================================================================
   Atividade 2.1: Personalização do Nome
   - Altere o texto em tela de #usuario-nome para o seu nome completo.

   Atividade 2.2: Cargo Profissional
   - Altere o texto de #usuario-cargo para "Desenvolvedor Front-End Júnior".

   Atividade 2.3: Status Ativo
   - Altere o texto de #usuario-status para "Disponível para Projetos".
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:

usuario1.textContent = "Alice Rosa da Silva";

usuario2.textContent = "Desenvolvedor Front-End Júnior";

usuario3.textContent = "Disponível para Projetos";





/* ==========================================================================
   BLOCO 3: SELEÇÃO MÚLTIPLA (querySelectorAll) & ALERTAS (innerHTML)
   ==========================================================================
   Atividade 3.1: Contagem da Sprint
   - Capture todos os itens da lista com a classe .tarefa-item.
   - Exiba no Console a quantidade total de tarefas encontradas.

   Atividade 3.2: Numeração Automática
   - Percorra a coleção de tarefas e adicione o número de ordem antes do texto
     original de cada item (ex: "1. Finalizar estrutura semântica").

   Atividade 3.3: Alerta Estruturado e Experimento de Segurança
   - Capture o painel vazio #painel-notificacao.
   - Primeiro teste atribuir "<strong>URGENTE:</strong> Manutenção hoje às 22h."
     como texto puro e observe a tela.
   - Em seguida, injete o mesmo conteúdo interpretando a tag HTML para destacar
     a palavra URGENTE em negrito real.
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo:
const lista = document.querySelectorAll('.tarefa-item')
console.log(lista.length)


lista.forEach((tarefa,index) =>{
   tarefa.textContent = `${(index +1)}: ${tarefa.textContent}`
});


const painel = document.querySelector('#painel-notificacao');

painel.textContent = '<strong>URGENTE:<strong/> Manutenção hoje ás 22h.';

painel.innerHTML = "<strong>URGENTE:</strong> Manutenção hoje às 22h.";





/* ==========================================================================
   BLOCO 4: MANIPULAÇÃO DE ATRIBUTOS (getAttribute & setAttribute)
   ==========================================================================
   Atividade 4.1: Auditoria de Imagem
   - Capture a imagem #avatar-usuario.
   - Leia e exiba no Console o endereço atual do atributo src.

   Atividade 4.2: Troca de Avatar e Acessibilidade
   - Atualize o atributo src da imagem para uma nova URL de foto de perfil.
   - Atualize o atributo alt com uma descrição acessível contendo seu nome.

   Atividade 4.3: Portfólio em Nova Aba
   - Capture o botão de link #link-portfolio.
   - Atualize o atributo href para "https://github.com".
   - Adicione o atributo target="_blank" para abrir em nova aba ao clicar.
   ========================================================================== */

// Escreva o código do Bloco 4 abaixo:

const avatar= document.querySelector('#avatar-usuario');
console.log(avatar.getAttribute('src'));

avatar.setAttribute('src','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo3CHwv2iWKBGiZJjNyPXhFXkCfIYbzzRqs86kTQbljt1Ju97pz2I13wwC&s=10')
avatar.setAttribute('alt','Alice Rosa')

const botaoLink = document.querySelector('#link-portfolio');
botaoLink.setAttribute('href', "https://github.com");

botaoLink.setAttribute('target','_blank')




