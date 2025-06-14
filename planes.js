function obtenerNombreUsuario() {
    const usuario = JSON.parse(localStorage.getItem('usuarioRegistrado'));
    return usuario && usuario.nombre ? usuario.nombre : null;
}

window.addEventListener('DOMContentLoaded', () => {
    const nombre = obtenerNombreUsuario();
    const contenedor = document.getElementById('nombre-usuario');

    if (nombre && contenedor) {
        contenedor.textContent = `Hola, ${nombre}`;
        contenedor.style.fontWeight = 'bold';
        contenedor.style.color = '#2ECC71';
    }
    renderMarcasRegistradas();
});

function toggleMenu(e) {
    const menu = document.querySelector('.menu-ajustes');
    menu.classList.toggle('open');
    if (e) e.stopPropagation();
}

window.addEventListener('click', function (event) {
    const menu = document.querySelector('.menu-ajustes');
    const perfilBtn = document.querySelector('.foto-perfil');
    if (menu && menu.classList.contains('open')) {
        if (!menu.contains(event.target) && (!perfilBtn || !perfilBtn.contains(event.target))) {
            menu.classList.remove('open');
        }
    }
});

function cerrarSesion() {
    window.location.href = 'index.html';
}

const modal = document.getElementById("miModal");
const restaurantes = document.querySelectorAll(".restaurante");

restaurantes.forEach(rest => {
    rest.addEventListener("click", (e) => {
        e.stopPropagation();
        const tagsArr = rest.dataset.tags ? rest.dataset.tags.split(' ').filter(t => t) : [];
        const marca = {
            nombre: rest.dataset.nombre,
            descripcion: rest.dataset.descripcion,
            direccion: rest.dataset.direccion,
            imagen: rest.dataset.imagenModal, 
            tags: tagsArr.join(' ')
        };
        mostrarModalMarca(marca);
    });
});

function guardarFavorito(nombreMarca, datosRestaurante) {
    const usuarioJson = localStorage.getItem('usuarioRegistrado');
    if (!usuarioJson) {
        mostrarMensajeModal('Debes iniciar sesión para guardar favoritos.');
        return;
    }
    const usuario = JSON.parse(usuarioJson);
    let favoritos = usuario.favoritos || [];
    if (favoritos.find(fav => fav.nombre === nombreMarca)) {
        mostrarMensajeModal('Ya está en tus favoritos.');
        return;
    }
    favoritos.push(datosRestaurante);
    usuario.favoritos = favoritos;
    localStorage.setItem('usuario_' + usuario.nombre, JSON.stringify(usuario));
    localStorage.setItem('usuarioRegistrado', JSON.stringify(usuario));
    mostrarMensajeModal('Guardado en favoritos.');
    renderFavoritosBtn();
}

function quitarFavorito(nombreMarca) {
    const usuarioJson = localStorage.getItem('usuarioRegistrado');
    if (!usuarioJson) return;
    const usuario = JSON.parse(usuarioJson);
    let favoritos = usuario.favoritos || [];
    favoritos = favoritos.filter(fav => fav.nombre !== nombreMarca);
    usuario.favoritos = favoritos;
    localStorage.setItem('usuario_' + usuario.nombre, JSON.stringify(usuario));
    localStorage.setItem('usuarioRegistrado', JSON.stringify(usuario));
    mostrarMensajeModal('Eliminado de favoritos.');
    renderFavoritosBtn();
}

function mostrarMensajeModal(mensaje) {
    let modalMsg = document.getElementById('modalMsgFavoritos');
    if (!modalMsg) {
        modalMsg = document.createElement('div');
        modalMsg.id = 'modalMsgFavoritos';
        modalMsg.style.position = 'fixed';
        modalMsg.style.top = '30px';
        modalMsg.style.left = '50%';
        modalMsg.style.transform = 'translateX(-50%)';
        modalMsg.style.background = '#2ECC71';
        modalMsg.style.color = 'white';
        modalMsg.style.padding = '15px 30px';
        modalMsg.style.borderRadius = '12px';
        modalMsg.style.zIndex = '3000';
        modalMsg.style.fontWeight = 'bold';
        document.body.appendChild(modalMsg);
    }
    modalMsg.textContent = mensaje;
    modalMsg.style.display = 'block';
    setTimeout(() => { modalMsg.style.display = 'none'; }, 1200);
}

function mostrarModalFavoritos() {
    let modalFav = document.getElementById('modalFavoritos');
    if (modalFav) modalFav.remove();
    modalFav = document.createElement('div');
    modalFav.id = 'modalFavoritos';
    modalFav.style.position = 'fixed';
    modalFav.style.top = '0';
    modalFav.style.left = '0';
    modalFav.style.width = '100vw';
    modalFav.style.height = '100vh';
    modalFav.style.background = 'rgba(0,0,0,0.5)';
    modalFav.style.display = 'flex';
    modalFav.style.justifyContent = 'center';
    modalFav.style.alignItems = 'center';
    modalFav.style.zIndex = '2000';
    modalFav.innerHTML = `<div style="background:white;padding:30px 20px;border-radius:18px;max-width:90vw;max-height:80vh;overflow:auto;position:relative;min-width:320px;">
        <span id="closeModalFavoritos" style="position:absolute;top:10px;right:18px;font-size:28px;font-weight:bold;cursor:pointer;color:#2ECC71;">&times;</span>
        <h2 style="color:#2ECC71;text-align:center;margin-bottom:18px;">Mis favoritos</h2>
        <div id="favoritosList" style="display:flex;flex-wrap:wrap;gap:18px;justify-content:center;"></div>
    </div>`;
    document.body.appendChild(modalFav);
    document.getElementById('closeModalFavoritos').onclick = () => modalFav.remove();
    renderFavoritosList();
}

function renderFavoritosList() {
    const usuarioJson = localStorage.getItem('usuarioRegistrado');
    const list = document.getElementById('favoritosList');
    if (!usuarioJson || !list) {
        list.innerHTML = '<p style="color:#888;">No hay favoritos guardados.</p>';
        return;
    }
    const usuario = JSON.parse(usuarioJson);
    const favoritos = usuario.favoritos || [];
    if (favoritos.length === 0) {
        list.innerHTML = '<p style="color:#888;">No hay favoritos guardados.</p>';
        return;
    }
    list.innerHTML = '';
    favoritos.forEach(fav => {
        const card = document.createElement('div');
        card.style.background = '#f7f7f7';
        card.style.borderRadius = '12px';
        card.style.padding = '12px';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'center';
        card.style.width = '140px';
        card.style.boxShadow = '0 2px 8px rgba(44,204,113,0.10)';
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <img src="${fav.imagen}" alt="${fav.nombre}" style="width:100px;height:100px;object-fit:cover;border-radius:10px;margin-bottom:10px;">
            <button class="btn-quitar-favorito" style="background:#e74c3c;color:white;border:none;padding:7px 14px;border-radius:8px;cursor:pointer;margin-top:8px;">Quitar de favoritos</button>
        `;
        const img = card.querySelector('img');
        img.onclick = (e) => {
            e.stopPropagation();
            mostrarModalMarca(fav);
        };
        card.querySelector('.btn-quitar-favorito').onclick = (e) => {
            e.stopPropagation();
            quitarFavorito(fav.nombre);
            renderFavoritosList();
        };
        list.appendChild(card);
    });
}

function renderMarcasRegistradas() {
    const contenedor = document.getElementById('marcas-registradas-list');
    if (!contenedor) return;
    contenedor.innerHTML = '';
    const marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
    marcas.forEach(marca => {
        const card = document.createElement('div');
        card.className = 'marca-card';
        card.innerHTML = `<img src="${marca.logo || 'imagenes/Marca.png'}" class="marca-card-img" alt="${marca.nombreMarca}" />`;
        card.onclick = (e) => {
            e.stopPropagation();
            mostrarModalMarca(marca);
        };
        contenedor.appendChild(card);
    });
}

function mostrarModalMarca(marca) {
    if (marca.nombreMarca) {
        let marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
        const index = marcas.findIndex(m => m.nombreMarca === marca.nombreMarca);
        if (index !== -1) {
            marcas[index].visitas = (marcas[index].visitas || 0) + 1;
            localStorage.setItem('marcasRegistradas', JSON.stringify(marcas));
            if (localStorage.getItem('marcaLogueada') && JSON.parse(localStorage.getItem('marcaLogueada')).nombreMarca === marca.nombreMarca) {
                const activa = JSON.parse(localStorage.getItem('marcaLogueada'));
                activa.visitas = marcas[index].visitas;
                localStorage.setItem('marcaLogueada', JSON.stringify(activa));
            }
        }
    }
    let modal = document.getElementById('modalMarcaRegistrada');
    if (modal) modal.remove();
    modal = document.createElement('div');
    modal.id = 'modalMarcaRegistrada';
    modal.className = 'modal-marca';
    const isRegistrada = !!marca.nombreMarca;
    const nombre = isRegistrada ? marca.nombreMarca : marca.nombre;
    const descripcion = isRegistrada ? (marca.descripcion || '') : (marca.descripcion || '');
    const direccion = isRegistrada ? (marca.direccion || '') : (marca.direccion || '');
    let imagen = '';
    if (isRegistrada) {
        imagen = marca.fotoMarca || marca.logo || 'imagenes/Marca.png';
    } else {
        imagen = marca.imagen || '';
    }
    let galeriaHtml = '';
    if (isRegistrada && Array.isArray(marca.fotosGaleria) && marca.fotosGaleria.some(f => f)) {
        const fotos = marca.fotosGaleria.filter(f => f);
        galeriaHtml = `
        <div class="carrusel-galeria-marca" style="width:100%;max-width:320px;margin:0 auto 18px auto;position:relative;">
            <button class="carrusel-prev" style="position:absolute;left:0;top:50%;transform:translateY(-50%);background:#2ECC71;border:none;color:white;font-size:2rem;border-radius:50%;width:36px;height:36px;z-index:2;cursor:pointer;">&#8249;</button>
            <div class="carrusel-fotos" style="overflow:hidden;width:100%;height:180px;display:flex;align-items:center;justify-content:center;">
                ${fotos.map((foto, idx) => `<img src="${foto}" class="carrusel-foto" data-idx="${idx}" style="width:100%;height:180px;object-fit:cover;display:${idx===0?'block':'none'};border-radius:14px;">`).join('')}
            </div>
            <button class="carrusel-next" style="position:absolute;right:0;top:50%;transform:translateY(-50%);background:#2ECC71;border:none;color:white;font-size:2rem;border-radius:50%;width:36px;height:36px;z-index:2;cursor:pointer;">&#8250;</button>
        </div>`;
    } else {
        galeriaHtml = `<img src="${imagen}" class="modal-marca-img" alt="${nombre}" />`;
    }
    modal.innerHTML = `
        <div class="modal-marca-content">
            <span class="close-marca-modal">&times;</span>
            ${galeriaHtml}
            <div class="modal-marca-info">
                <strong>Nombre:</strong> <span class="nombre-marca-modal">${nombre}</span><br>
                <strong>Descripción:</strong> <span class="desc-marca-modal">${descripcion}</span><br>
                <strong>Dirección:</strong> <span class="dir-marca-modal">${direccion}</span><br>
                ${isRegistrada ? `<strong>Teléfono local:</strong> ${marca.telLocal || ''}<br><strong>Horario:</strong> ${marca.horario || ''}<br>` : ''}
                <strong>Tags:</strong>
                <div class="modal-marca-tags">${(isRegistrada ? [...(marca.tags||[]),...(marca.tagsExtra||[])] : (marca.tags ? marca.tags.split(' ') : [])).map(tag => `<span class='modal-marca-tag'>${tag}</span>`).join('')}</div>
                <button id="btn-guardar-favorito" style="margin-top:15px; background:#2ECC71; color:white; border:none; padding:10px 15px; border-radius:10px; cursor:pointer;">Guardar en mis favoritos🤍</button>
                <button id="btn-comentario" style="margin-top:15px; margin-left:10px; background:#2ECC71; color:white; border:none; padding:10px 15px; border-radius:10px; cursor:pointer;">Añadir comentario</button>
                <div id="comentarios-modal" style="margin-top:18px;"></div>
            </div>
        </div>`;
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    if (isRegistrada && Array.isArray(marca.fotosGaleria) && marca.fotosGaleria.some(f => f)) {
        let idxActual = 0;
        const fotos = marca.fotosGaleria.filter(f => f);
        const carruselFotos = modal.querySelectorAll('.carrusel-foto');
        const btnPrev = modal.querySelector('.carrusel-prev');
        const btnNext = modal.querySelector('.carrusel-next');
        function mostrarFoto(idx) {
            carruselFotos.forEach((img, i) => {
                img.style.display = i === idx ? 'block' : 'none';
            });
        }
        btnPrev.onclick = (e) => {
            e.stopPropagation();
            idxActual = (idxActual - 1 + fotos.length) % fotos.length;
            mostrarFoto(idxActual);
        };
        btnNext.onclick = (e) => {
            e.stopPropagation();
            idxActual = (idxActual + 1) % fotos.length;
            mostrarFoto(idxActual);
        };
    }
    setTimeout(() => {
        modal.querySelector('.close-marca-modal').onclick = () => modal.remove();
        window.onclick = function (event) {
            if (event.target === modal) modal.remove();
        };
        renderFavoritosBtn();
        const btnComentario = modal.querySelector('#btn-comentario');
        btnComentario.style.background = '#2ECC71';
        btnComentario.style.color = 'white';
        const comentariosCont = modal.querySelector('#comentarios-modal');
        const comentariosKey = 'marca_' + nombre.replace(/\s+/g, '_');
        renderComentarios(comentariosKey, comentariosCont);
        btnComentario.onclick = (ev) => {
            ev.stopPropagation();
            if (!modal.querySelector('#input-comentario')) {
                const input = document.createElement('input');
                input.type = 'text';
                input.id = 'input-comentario';
                input.placeholder = 'Escribe tu comentario...';
                input.style.marginTop = '10px';
                input.style.width = '80%';
                input.style.padding = '7px';
                input.style.borderRadius = '7px';
                input.style.border = '1px solid #ccc';
                const btnEnviar = document.createElement('button');
                btnEnviar.textContent = 'Enviar';
                btnEnviar.style.marginLeft = '8px';
                btnEnviar.style.background = '#2ECC71';
                btnEnviar.style.color = 'white';
                btnEnviar.style.border = 'none';
                btnEnviar.style.padding = '7px 14px';
                btnEnviar.style.borderRadius = '7px';
                btnEnviar.style.cursor = 'pointer';
                btnEnviar.onclick = () => {
                    const val = input.value.trim();
                    if (val) {
                        addComentario(comentariosKey, val);
                        renderComentarios(comentariosKey, comentariosCont);
                        input.value = '';
                    }
                };
                comentariosCont.parentNode.insertBefore(input, comentariosCont);
                comentariosCont.parentNode.insertBefore(btnEnviar, comentariosCont);
            }
        };
    }, 100);
}

function mostrarModalComentario(key, contenedorComentarios) {
    let modalComentario = document.getElementById('modalComentario');
    if (modalComentario) modalComentario.remove();
    modalComentario = document.createElement('div');
    modalComentario.id = 'modalComentario';
    modalComentario.style.position = 'fixed';
    modalComentario.style.top = '0';
    modalComentario.style.left = '0';
    modalComentario.style.width = '100vw';
    modalComentario.style.height = '100vh';
    modalComentario.style.background = 'rgba(0,0,0,0.5)';
    modalComentario.style.display = 'flex';
    modalComentario.style.justifyContent = 'center';
    modalComentario.style.alignItems = 'center';
    modalComentario.style.zIndex = '3000';
    modalComentario.innerHTML = `<div style="background:white;padding:30px 20px;border-radius:18px;max-width:90vw;min-width:320px;position:relative;">
        <span id="closeModalComentario" style="position:absolute;top:10px;right:18px;font-size:28px;font-weight:bold;cursor:pointer;color:#3498db;">&times;</span>
        <h3 style="color:#3498db;text-align:center;margin-bottom:18px;">Añadir comentario</h3>
        <textarea id="inputComentario" style="width:100%;height:80px;border-radius:8px;padding:8px;resize:none;"></textarea>
        <button id="guardarComentario" style="margin-top:15px; background:#3498db; color:white; border:none; padding:10px 15px; border-radius:10px; cursor:pointer;float:right;">Guardar</button>
    </div>`;
    document.body.appendChild(modalComentario);
    document.getElementById('closeModalComentario').onclick = () => modalComentario.remove();
    document.getElementById('guardarComentario').onclick = () => {
        const texto = document.getElementById('inputComentario').value.trim();
        if (texto) {
            addComentario(key, texto);
            renderComentarios(key, contenedorComentarios);
            modalComentario.remove();
        }
    };
    modalComentario.addEventListener('mousedown', function(e) {
        if (e.target === modalComentario) modalComentario.remove();
    });
}

function renderFavoritosBtn() {
    const modal = document.querySelector('.modal-marca');
    if (!modal) return;
    const btn = modal.querySelector('#btn-guardar-favorito');
    if (!btn) return;
    const nombre = modal.querySelector('.nombre-marca-modal')?.textContent?.trim();
    const descripcion = modal.querySelector('.desc-marca-modal')?.textContent?.trim() || '';
    const direccion = modal.querySelector('.dir-marca-modal')?.textContent?.trim() || '';
    const imagen = modal.querySelector('.modal-marca-img')?.src || '';
    const tags = Array.from(modal.querySelectorAll('.modal-marca-tag')).map(t => t.textContent).join(' ');
    const usuarioJson = localStorage.getItem('usuarioRegistrado');
    if (!usuarioJson || !nombre) return;
    const usuario = JSON.parse(usuarioJson);
    const favoritos = usuario.favoritos || [];
    const esFavorito = favoritos.some(fav => fav.nombre === nombre);
    if (esFavorito) {
        btn.textContent = 'Quitar de favoritos';
        btn.style.background = '#e74c3c';
        btn.onclick = (ev) => {
            ev.stopPropagation();
            quitarFavorito(nombre);
            renderFavoritosBtn();
        };
    } else {
        btn.textContent = 'Guardar en mis favoritos🤍';
        btn.style.background = '#2ECC71';
        btn.onclick = (ev) => {
            ev.stopPropagation();
            const datosRestaurante = {
                nombre,
                descripcion,
                direccion,
                imagen,
                tags
            };
            guardarFavorito(nombre, datosRestaurante);
            renderFavoritosBtn();
        };
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const linkFav = Array.from(document.querySelectorAll('.opciones-ajustes a')).find(a => a.textContent.includes('Tags favoritos'));
    if (linkFav) {
        linkFav.onclick = (e) => {
            e.preventDefault();
            mostrarModalFavoritos();
        };
    }
});

const fotoPerfil = document.querySelector('.foto-perfil');
const inputFoto = document.getElementById('inputFoto');

if (fotoPerfil && inputFoto) {
    const nombre = obtenerNombreUsuario();
    window.addEventListener('load', () => {
        if (nombre) {
            const fotoGuardada = localStorage.getItem('fotoPerfil_' + nombre);
            if (fotoGuardada) {
                fotoPerfil.src = fotoGuardada;
            }
        }
    });

    fotoPerfil.addEventListener('click', () => inputFoto.click());

    inputFoto.addEventListener('change', () => {
        const file = inputFoto.files[0];
        if (file && nombre) {
            const reader = new FileReader();
            reader.onload = () => {
                const base64 = reader.result;
                fotoPerfil.src = base64;
                localStorage.setItem('fotoPerfil_' + nombre, base64);
            };
            reader.readAsDataURL(file);
        }
    });
}

const buscador = document.getElementById('busqueda');
if (buscador) {
    buscador.addEventListener('input', function () {
        const texto = this.value.toLowerCase();

        restaurantes.forEach(rest => {
            const nombre = rest.dataset.nombre?.toLowerCase() || '';
            const descripcion = rest.dataset.descripcion?.toLowerCase() || '';
            const direccion = rest.dataset.direccion?.toLowerCase() || '';
            const tags = rest.dataset.tags?.toLowerCase() || '';
            rest.style.display = nombre.includes(texto) || descripcion.includes(texto) || direccion.includes(texto) || tags.includes(texto)
                ? "inline-block"
                : "none";
        });

        buscarMarca(texto);
    });
}

function buscarMarca(texto) {
    const marcas = JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
    const contenedor = document.getElementById('marcas-registradas-list');
    if (!contenedor) return;
    contenedor.innerHTML = '';
    texto = texto.toLowerCase();
    marcas.filter(marca => {
        const nombre = (marca.nombreMarca || '').toLowerCase();
        const descripcion = (marca.descripcion || '').toLowerCase();
        const direccion = (marca.direccion || '').toLowerCase();
        const tags = [...(marca.tags || []), ...(marca.tagsExtra || [])].join(' ').toLowerCase();
        return nombre.includes(texto) || descripcion.includes(texto) || direccion.includes(texto) || tags.includes(texto);
    }).forEach(marca => {
        const card = document.createElement('div');
        card.className = 'marca-card';
        card.innerHTML = `<img src="${marca.logo || 'imagenes/Marca.png'}" class="marca-card-img" alt="${marca.nombreMarca}" />`;
        card.addEventListener('click', () => mostrarModalMarca(marca));
        contenedor.appendChild(card);
    });
}

function getComentarios(key) {
    return JSON.parse(localStorage.getItem('comentarios_' + key)) || [];
}

function addComentario(key, comentario) {
    let usuario = null;
    try {
        const user = JSON.parse(localStorage.getItem('usuarioRegistrado'));
        usuario = user && user.nombre ? user.nombre : 'Usuario';
    } catch (e) {
        usuario = 'Usuario';
    }
    const comentarios = getComentarios(key);
    if (typeof comentario === 'string') {
        comentarios.push({ usuario, texto: comentario });
    } else if (comentario && typeof comentario === 'object' && comentario.texto) {
        comentarios.push(comentario);
    }
    localStorage.setItem('comentarios_' + key, JSON.stringify(comentarios));
}

function renderComentarios(key, contenedor) {
    const comentarios = getComentarios(key);
    contenedor.innerHTML = comentarios.length
        ? comentarios.map(c => {
            const usuario = c && c.usuario && c.usuario !== 'undefined' ? c.usuario : 'Usuario';
            const texto = c && c.texto ? c.texto : (typeof c === 'string' ? c : '');
            return `<div class='comentario-item'><strong>${usuario}</strong><br>${texto}</div>`;
        }).join('')
        : '<p class="comentario-vacio">No hay comentarios aún.</p>';
}

function enableCloseOnOutsideModal() {
    document.addEventListener('mousedown', function(e) {
        const modalFav = document.getElementById('modalFavoritos');
        if (modalFav && e.target === modalFav) {
            modalFav.remove();
        }
    });
    document.addEventListener('mousedown', function(e) {
        const modals = document.querySelectorAll('.modal-marca');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
    document.addEventListener('mousedown', function(e) {
        const modalMsg = document.getElementById('modalMsgFavoritos');
        if (modalMsg && e.target === modalMsg) {
            modalMsg.style.display = 'none';
        }
    });
}
enableCloseOnOutsideModal();

window.addEventListener('DOMContentLoaded', () => {
    const nombre = obtenerNombreUsuario();
    if (nombre) {
        const perfilGuardado = localStorage.getItem('usuario_' + nombre);
        if (perfilGuardado) {
            localStorage.setItem('usuarioRegistrado', perfilGuardado);
        }
    }
});
