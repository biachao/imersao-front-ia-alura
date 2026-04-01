// Armazenar perfil ativo no localStorage
const profiles = document.querySelectorAll('.profile');
profiles.forEach(profile => {
    profile.addEventListener('click', () => {
        const nome = profile.getAttribute('data-nome');
        const imagem = profile.getAttribute('data-imagem');
        localStorage.setItem('perfilAtivoNome', nome);
        localStorage.setItem('perfilAtivoImagem', imagem);
    });
});