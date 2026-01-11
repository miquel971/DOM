const notaInput = document.getElementById('nota-input');
const btnAgregar = document.getElementById('btn-agregar');
const listaNotas = document.getElementById('lista-notas');

function agregarNota() {
    const texto = notaInput.value;

    if (texto !== "") {
        const li = document.createElement('li');
        
        li.innerHTML = `
            <span>${texto}</span>
            <button class="btn-eliminar">Eliminar</button>
        `;

        listaNotas.appendChild(li);
        notaInput.value = "";
    }
}

btnAgregar.addEventListener('click', () => {
    agregarNota();
});

notaInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        agregarNota();
    }
});

listaNotas.addEventListener('click', (event) => {
    if (event.target.classList.contains('btn-eliminar')) {
        const padre = event.target.parentElement;
        listaNotas.removeChild(padre);
    }
});