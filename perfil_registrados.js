document.addEventListener('DOMContentLoaded',
    function () {
    const usuario = JSON.parse(localStorage.getItem('usuarioRegistrado')) || {};
    // Foto de perfil personalizada
    const fotoPerfil = document.querySelector('.foto-perfil');
    const inputFoto = document.getElementById('inputFoto');
    fotoPerfil.style.cursor = 'pointer';
    const nombreUsuario = usuario.nombre;
    if (nombreUsuario) {
        const fotoGuardada = localStorage.getItem('fotoPerfil_' + nombreUsuario);
        if (fotoGuardada) {
            fotoPerfil.src = fotoGuardada;
        } else if (usuario.fotoPerfil) {
            fotoPerfil.src = usuario.fotoPerfil;
        }
    } else if (usuario.fotoPerfil) {
        fotoPerfil.src = usuario.fotoPerfil;
    }
    fotoPerfil.addEventListener('click', function() {
        inputFoto.click();
    });
    inputFoto.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file && nombreUsuario) {
            const reader = new FileReader();
            reader.onload = function(evt) {
                fotoPerfil.src = evt.target.result;
                localStorage.setItem('fotoPerfil_' + nombreUsuario, evt.target.result);
                usuario.fotoPerfil = evt.target.result;
                localStorage.setItem('usuarioRegistrado', JSON.stringify(usuario));
            };
            reader.readAsDataURL(file);
        }
    });

    // Mostrar los datos debajo de la foto, centrados y con estilo
    const infoUsuario = document.querySelector('.info-usuario');
    infoUsuario.style.display = 'flex';
    infoUsuario.style.flexDirection = 'column';
    infoUsuario.style.alignItems = 'center';
    infoUsuario.style.marginTop = '30px';

    document.getElementById('nombre-usuario').textContent = usuario.nombre ? 'Nombre: ' + usuario.nombre : '';
    document.getElementById('correo-usuario').textContent = usuario.email ? 'Correo: ' + usuario.email : '';
    document.getElementById('telefono-usuario').innerHTML = usuario.telefono ? 'Teléfono: <span id="telefono-editable" contenteditable="true">' + usuario.telefono + '</span>' : 'Teléfono: <span id="telefono-editable" contenteditable="true"></span>';

    // Mostrar tags correctamente formateados y editables
    let tagsStr = '';
    if (usuario.tags) {
        if (Array.isArray(usuario.tags)) {
            tagsStr = usuario.tags.map(t => t.startsWith('#') ? t : '#' + t).join(' ');
        } else if (typeof usuario.tags === 'string') {
            tagsStr = usuario.tags.split(/\s+/).map(t => t.startsWith('#') ? t : '#' + t).join(' ');
        }
    }
    document.getElementById('tags').innerHTML = 'Tags: <span id="tags-editable" contenteditable="true">' + tagsStr + '</span>';

    // Guardar cambios al salir de los campos editables
    document.getElementById('telefono-editable').addEventListener('blur', function() {
        const usuario = JSON.parse(localStorage.getItem('usuarioRegistrado')) || {};
        usuario.telefono = this.textContent.trim();
        localStorage.setItem('usuarioRegistrado', JSON.stringify(usuario));
    });
    document.getElementById('tags-editable').addEventListener('blur', function() {
        const usuario = JSON.parse(localStorage.getItem('usuarioRegistrado')) || {};
        // Guardar como string separado por espacios
        usuario.tags = this.textContent.trim();
        localStorage.setItem('usuarioRegistrado', JSON.stringify(usuario));
    });

    // --- GALERÍA: solo 4 fotos ---
    const galeriaFotos = document.getElementById('galeriaFotosMarca');
    const inputGaleria = document.getElementById('inputGaleriaMarca');
    let fotosGuardadas = JSON.parse(localStorage.getItem('galeriaVisitas')) || [];
    function renderGaleria() {
        const casillas = galeriaFotos.querySelectorAll('.casilla-foto-marca');
        casillas.forEach((casilla, idx) => {
            casilla.innerHTML = '';
            if (fotosGuardadas[idx]) {
                const img = document.createElement('img');
                img.src = fotosGuardadas[idx];
                casilla.appendChild(img);
            }
            casilla.onclick = () => {
                if (idx < 4) {
                    inputGaleria.dataset.index = idx;
                    inputGaleria.click();
                }
            };
            // Ocultar casillas extra
            casilla.style.display = idx < 4 ? 'flex' : 'none';
        });
    }
    renderGaleria();
    inputGaleria.addEventListener('change', function(e) {
        const idx = parseInt(inputGaleria.dataset.index || '0');
        const file = e.target.files[0];
        if (file && idx < 4) {
            const reader = new FileReader();
            reader.onload = function(evt) {
                fotosGuardadas[idx] = evt.target.result;
                localStorage.setItem('galeriaVisitas', JSON.stringify(fotosGuardadas));
                renderGaleria();
            };
            reader.readAsDataURL(file);
        }
        inputGaleria.value = '';
    });
});

