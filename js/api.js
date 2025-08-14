const api = {
    async buscarInfoPets() {
        try {
            const response = await fetch('http://localhost:3000/pets');
            return await response.json();
        } catch (error) {
            console.error('Erro ao buscar informações dos pets:', error);
            throw error;
        }
    }
}

export default api;