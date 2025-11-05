// Template de cards de projetos
export function criarCardProjeto(projeto) {
  return `<div class="card">
            <img src="${projeto.img}" alt="${projeto.titulo}">
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <a href="#" class="btn-secondary">Ver Detalhes</a>
          </div>`;
}
