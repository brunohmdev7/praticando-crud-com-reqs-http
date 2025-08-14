import api from './api.js';

const ui = {
    async renderizarListaPets() {
        const listaPets = document.getElementById('lista-pets');
        try {
            const pets = await api.buscarInfoPets();
            pets.forEach(pet => {
                listaPets.innerHTML += `
                <li class="li-pet" data-id="${pet.id}">
                <div class="pet-especie">Espécie: ${pet.especie}</div>
                <div class="pet-nome">Nome: ${pet.nome}</div>
                <div class="pet-raca">Raça: ${pet.raca}</div>
                </li>
                `;
            });
        }
        catch (error) {
            console.error('Erro ao renderizar lista de pets:', error);
        }
    }
};

export default ui;
