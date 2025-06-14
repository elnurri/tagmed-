window.addEventListener('DOMContentLoaded', function() {
    const marca = JSON.parse(localStorage.getItem('marcaLogueada'));
    const fotoPerfil = document.querySelector('.foto-perfil');
    const inputFoto = document.getElementById('inputFoto');
    const nombreUsuario = document.getElementById('nombre-usuario');
    const contadorVisitas = document.getElementById('numeroVisitas');
    if (contadorVisitas) {
        contadorVisitas.textContent = marca.visitas || 0;
    }

    if (marca) {
        if (marca.logo) {
            fotoPerfil.src = marca.logo;
        }
        nombreUsuario.textContent = `Bienvenido ${marca.nombreAdmin} a su perfil de ${marca.nombreMarca}`;
        nombreUsuario.style.fontWeight = 'bold';
        nombreUsuario.style.color = '#2ECC71';

        document.getElementById('direccionMarca').textContent = marca.direccion || '';
        document.getElementById('telefonoMarca').textContent = marca.telLocal || '';
        document.getElementById('telefonoAdmin').textContent = marca.telAdmin || '';
        document.getElementById('horarioMarca').textContent = marca.horario || '';
        document.getElementById('descripcionMarca').textContent = marca.descripcion || '';

        const tagsContainer = document.getElementById('tagsMarcaContainer');
        const tagsExtraContainer = document.getElementById('tagsExtraContainer');
        if (!Array.isArray(marca.tagsExtra)) marca.tagsExtra = [];
        function renderTagsOriginales() {
            tagsContainer.innerHTML = '';
            if (Array.isArray(marca.tags) && marca.tags.length > 0) {
                marca.tags.forEach(tag => {
                    const tagEl = document.createElement('span');
                    tagEl.className = 'tag-marca';
                    tagEl.textContent = tag;
                    tagsContainer.appendChild(tagEl);
                });
            } else {
                tagsContainer.innerHTML = '<span style="color:#888;font-size:1rem;">Sin tags</span>';
            }
        }
        function renderTagsExtra() {
            tagsExtraContainer.innerHTML = '';
            if (Array.isArray(marca.tagsExtra) && marca.tagsExtra.length > 0) {
                marca.tagsExtra.forEach(tag => {
                    const tagEl = document.createElement('span');
                    tagEl.className = 'tag-marca';
                    tagEl.textContent = tag;
                    tagsExtraContainer.appendChild(tagEl);
                });
            }
        }
        renderTagsOriginales();
        renderTagsExtra();
        const btnAddTag = document.getElementById('btnAddTag');
        const modalAddTag = document.getElementById('modalAddTag');
        const closeAddTag = document.getElementById('closeAddTag');
        const nuevoTagInput = document.getElementById('nuevoTagInput');
        const guardarNuevoTag = document.getElementById('guardarNuevoTag');
        if (btnAddTag && modalAddTag && closeAddTag && nuevoTagInput && guardarNuevoTag) {
            btnAddTag.onclick = function() {
                modalAddTag.style.display = 'flex';
                nuevoTagInput.value = '';
                setTimeout(() => { nuevoTagInput.focus(); }, 100);
            };
            closeAddTag.onclick = function() {
                modalAddTag.style.display = 'none';
            };
            window.addEventListener('mousedown', function(event) {
                if (modalAddTag.style.display === 'flex' && !modalAddTag.querySelector('.modal-add-tag-content').contains(event.target) && event.target !== btnAddTag) {
                    modalAddTag.style.display = 'none';
                }
            });
            guardarNuevoTag.onclick = function() {
                const nuevoTag = nuevoTagInput.value.trim();
                if (nuevoTag && (!marca.tagsExtra.includes(nuevoTag))) {
                    marca.tagsExtra.push(nuevoTag);
                    localStorage.setItem('marcaLogueada', JSON.stringify(marca));
                    let marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
                    marcas = marcas.map(m => m.nombreMarca === marca.nombreMarca ? {...m, tagsExtra: marca.tagsExtra} : m);
                    localStorage.setItem('marcasRegistradas', JSON.stringify(marcas));
                    renderTagsExtra();
                    modalAddTag.style.display = 'none';
                } else if (!nuevoTag) {
                    nuevoTagInput.style.borderColor = 'red';
                } else {
                    nuevoTagInput.style.borderColor = '#2ECC71';
                }
            };
            nuevoTagInput.oninput = function() {
                nuevoTagInput.style.borderColor = '#2ECC71';
            };
        }

        fotoPerfil.addEventListener('click', function() {
            inputFoto.click();
        });
        inputFoto.addEventListener('change', function() {
            const file = inputFoto.files[0];
            if (file && marca) {
                const reader = new FileReader();
                reader.onload = function() {
                    const base64 = reader.result;
                    fotoPerfil.src = base64;
                    marca.logo = base64;
                    localStorage.setItem('marcaLogueada', JSON.stringify(marca));
                    let marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
                    marcas = marcas.map(m => m.nombreMarca === marca.nombreMarca ? {...m, logo: base64} : m);
                    localStorage.setItem('marcasRegistradas', JSON.stringify(marcas));
                };
                reader.readAsDataURL(file);
            }
        });

        const galeriaFotos = document.getElementById('galeriaFotosMarca');
        const inputGaleria = document.getElementById('inputGaleriaMarca');
        let indexFotoActual = null;
        if (!Array.isArray(marca.fotosGaleria)) marca.fotosGaleria = [null, null, null, null, null, null];
        if (marca.fotosGaleria.length < 6) {
            while (marca.fotosGaleria.length < 6) marca.fotosGaleria.push(null);
        }
        function renderGaleria() {
            Array.from(galeriaFotos.children).forEach((casilla, idx) => {
                casilla.innerHTML = '';
                casilla.style.background = '#f2f2f2';
                if (marca.fotosGaleria[idx]) {
                    const img = document.createElement('img');
                    img.src = marca.fotosGaleria[idx];
                    img.style.width = '100%';
                    img.style.height = '100%';
                    img.style.objectFit = 'cover';
                    img.style.borderRadius = '14px';
                    casilla.appendChild(img);
                    const btnDel = document.createElement('span');
                    btnDel.textContent = '×';
                    btnDel.style.position = 'absolute';
                    btnDel.style.top = '4px';
                    btnDel.style.right = '8px';
                    btnDel.style.color = '#e74c3c';
                    btnDel.style.fontWeight = 'bold';
                    btnDel.style.fontSize = '22px';
                    btnDel.style.cursor = 'pointer';
                    btnDel.onclick = (e) => {
                        e.stopPropagation();
                        marca.fotosGaleria[idx] = null;
                        localStorage.setItem('marcaLogueada', JSON.stringify(marca));
                        let marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
                        marcas = marcas.map(m => m.nombreMarca === marca.nombreMarca ? {...m, fotosGaleria: marca.fotosGaleria} : m);
                        localStorage.setItem('marcasRegistradas', JSON.stringify(marcas));
                        renderGaleria();
                    };
                    casilla.appendChild(btnDel);
                } else {
                    casilla.innerHTML = '<span style="color:#bbb;font-size:2.2rem;">+</span>';
                }
            });
        }
        renderGaleria();
        Array.from(galeriaFotos.children).forEach((casilla, idx) => {
            casilla.onclick = (e) => {
                if (e.target.tagName === 'SPAN') return; 
                indexFotoActual = idx;
                inputGaleria.value = '';
                inputGaleria.click();
            };
        });
        inputGaleria.addEventListener('change', function() {
            const file = inputGaleria.files[0];
            if (file && indexFotoActual !== null) {
                const reader = new FileReader();
                reader.onload = function() {
                    marca.fotosGaleria[indexFotoActual] = reader.result;
                    localStorage.setItem('marcaLogueada', JSON.stringify(marca));
                    let marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
                    marcas = marcas.map(m => m.nombreMarca === marca.nombreMarca ? {...m, fotosGaleria: marca.fotosGaleria} : m);
                    localStorage.setItem('marcasRegistradas', JSON.stringify(marcas));
                    renderGaleria();
                };
                reader.readAsDataURL(file);
            }
        });

        const btnVerComentarios = document.getElementById('btnVerComentarios');
        const modalComentarios = document.getElementById('modalComentariosMarca');
        const closeComentarios = document.getElementById('closeComentariosMarca');
        const listaComentarios = document.getElementById('listaComentariosMarca');
        if (btnVerComentarios && modalComentarios && closeComentarios) {
            btnVerComentarios.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                renderComentariosUsuarios();
                modalComentarios.style.display = 'block';
                modalComentarios.style.position = 'fixed';
                modalComentarios.style.left = '50%';
                modalComentarios.style.top = '50%';
                modalComentarios.style.transform = 'translate(-50%, -50%)';
                modalComentarios.style.zIndex = '3000';
                let fondoModal = document.getElementById('fondoModalComentarios');
                if (fondoModal) fondoModal.remove();
                fondoModal = document.createElement('div');
                fondoModal.id = 'fondoModalComentarios';
                fondoModal.style.position = 'fixed';
                fondoModal.style.left = '0';
                fondoModal.style.top = '0';
                fondoModal.style.width = '100vw';
                fondoModal.style.height = '100vh';
                fondoModal.style.background = 'rgba(0,0,0,0.25)';
                fondoModal.style.zIndex = '2999';
                document.body.appendChild(fondoModal);
                fondoModal.onclick = function(ev) {
                    if (!modalComentarios.contains(ev.target)) {
                        modalComentarios.style.display = 'none';
                        modalComentarios.style.position = '';
                        modalComentarios.style.left = '';
                        modalComentarios.style.top = '';
                        modalComentarios.style.transform = '';
                        modalComentarios.style.zIndex = '';
                        fondoModal.remove();
                    }
                };
            };
            closeComentarios.onclick = function() {
                modalComentarios.style.display = 'none';
                modalComentarios.style.position = '';
                modalComentarios.style.left = '';
                modalComentarios.style.top = '';
                modalComentarios.style.transform = '';
                modalComentarios.style.zIndex = '';
                var fondoModal = document.getElementById('fondoModalComentarios');
                if (fondoModal) fondoModal.remove();
            };
        }

        var btnMision = document.getElementById('btnMision');
        var misionModal = document.getElementById('misionModal');
        var closeMision = document.getElementById('closeMision');
        if (btnMision && misionModal && closeMision) {
            btnMision.onclick = function() {
                misionModal.style.display = 'block';
            };
            closeMision.onclick = function() {
                misionModal.style.display = 'none';
            };
            window.addEventListener('mousedown', function(event) {
                if (misionModal.style.display === 'block' && !misionModal.querySelector('.modal-mision-content').contains(event.target) && event.target !== btnMision) {
                    misionModal.style.display = 'none';
                }
            });
        }
    }

    window.addEventListener('mousedown', function(event) {
        const menu = document.querySelector('.menu-ajustes');
        const perfilBtn = document.querySelector('.btn-perfil');
        if (menu && menu.classList.contains('open')) {
            if (!menu.contains(event.target) && (!perfilBtn || !perfilBtn.contains(event.target))) {
                menu.classList.remove('open');
            }
        }
    });
});
JSON.parse(localStorage.getItem('marcaLogueada')).fotosGaleria
function toggleMenu() {
    const menu = document.querySelector('.menu-ajustes');
    menu.classList.toggle('open');
}

function renderComentariosUsuarios() {
    const contenedor = document.getElementById('listaComentariosMarca');
    if (!contenedor) return;

    const marca = JSON.parse(localStorage.getItem('marcaLogueada'));
    if (!marca || !marca.nombreMarca) {
        contenedor.innerHTML = '<p style="color:#888;">No se encontró información de la marca.</p>';
        return;
    }

    const key = 'marca_' + marca.nombreMarca.replace(/\s+/g, '_');
    const comentarios = JSON.parse(localStorage.getItem('comentarios_' + key)) || [];

    if (comentarios.length === 0) {
        contenedor.innerHTML = '<p style="color:#888;">Esta marca aún no tiene comentarios.</p>';
        return;
    }

    contenedor.innerHTML = comentarios.map(c => {
        const usuario = c.usuario || 'Usuario';
        const texto = c.texto || '';
        return `<div class="comentario-item" style="margin-bottom:12px;"><strong>${usuario}</strong><br>${texto}</div>`;
    }).join('');
}
function cerrarSesion() {
    localStorage.removeItem('marcaLogueada');
    window.location.href = 'index.html';
}
window.addEventListener('mousedown', function(event) {
    const menu = document.querySelector('.menu-ajustes');
    const perfilBtn = document.querySelector('.btn-perfil');
    if (menu && menu.classList.contains('open')) {
        if (!menu.contains(event.target) && (!perfilBtn || !perfilBtn.contains(event.target))) {
            menu.classList.remove('open');
        }
    }
});