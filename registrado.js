class Usuario {
    constructor(nombre, correo, telefono, contrasena, tags = []) {
        this.nombre = nombre;
        this.correo = correo;
        this.telefono = telefono;
        this.tags = tags;
        this.contrasena = contrasena;
    }

    static obtenerUsuarios() {
        return JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];
    }

    static guardarUsuarios(usuarios) {
        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuarios));
    }

    static yaExiste(correo, usuarios) {
        return usuarios.some(u => u.correo === correo);
    }
}

class Modal {
    static crearFondo() {
        const fondo = document.createElement('div');
        fondo.classList.add('fondo-modal');
        Object.assign(fondo.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: '1000'
        });
        return fondo;
    }

    static cerrar(fondo) {
        document.body.removeChild(fondo);
    }

    static mensaje(texto, callback = null) {
        const fondo = Modal.crearFondo();
        const contenedor = document.createElement('div');
        Object.assign(contenedor.style, {
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '12px',
            textAlign: 'center',
            width: '300px',
            boxShadow: '0 0 15px rgba(0,0,0,0.3)'
        });

        contenedor.innerHTML = `
            <p style="margin-bottom: 20px;">${texto}</p>
            <button id="cerrarMensaje">Aceptar</button>
        `;

        const boton = contenedor.querySelector('#cerrarMensaje');
        Object.assign(boton.style, {
            backgroundColor: '#2ECC71',
            color: 'white',
            padding: '10px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer'
        });

        boton.addEventListener('click', () => {
            Modal.cerrar(fondo);
            if (callback) callback();
        });

        fondo.appendChild(contenedor);
        document.body.appendChild(fondo);
    }
}

class Formulario {
    static aplicarEstilos(form) {
        Object.assign(form.style, {
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            width: '300px',
            boxShadow: '0 0 15px rgba(0,0,0,0.3)'
        });

        form.querySelectorAll('input, button').forEach(el => {
            Object.assign(el.style, {
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid #ccc'
            });
        });

        form.querySelectorAll('button').forEach(btn => {
            Object.assign(btn.style, {
                backgroundColor: '#2ECC71',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer'
            });
        });
    }

    static registro() {
        const fondo = Modal.crearFondo();
        const form = document.createElement('form');
        form.innerHTML = `
            <h2 style="text-align:center;">Registro de usuario</h2>
            <input type="text" id="nombre" placeholder="Nombre completo" required>
            <input type="email" id="correo" placeholder="Correo electrónico" required>
            <input type="tel" id="telefono" placeholder="Teléfono" required>
            <input type="text" id="tags" placeholder="Tags que me identifican (separadas por comas)" required>
            <input type="password" id="contrasena" placeholder="Contraseña" required>
            <input type="password" id="confirmar" placeholder="Confirmar contraseña" required>
            <button type="submit">Registrarse</button>
            <button type="button" id="cerrarRegistro">Cancelar</button>
        `;

        Formulario.aplicarEstilos(form);
        fondo.appendChild(form);
        document.body.appendChild(fondo);

        form.querySelector('#cerrarRegistro').addEventListener('click', () => Modal.cerrar(fondo));

        form.addEventListener('submit', e => {
            e.preventDefault();
            const nombre = form.querySelector('#nombre').value;
            const correo = form.querySelector('#correo').value;
            const telefono = form.querySelector('#telefono').value;
            const tags = form.querySelector('#tags').value
            .split(',')
            .map(tag => tag.trim())
          .filter(tag => tag !== '');

            const contrasena = form.querySelector('#contrasena').value;
            const confirmar = form.querySelector('#confirmar').value;

            if (contrasena !== confirmar) {
                Modal.mensaje("Las contraseñas no coinciden.");
                return;
            }

            let usuarios = Usuario.obtenerUsuarios();

            if (Usuario.yaExiste(correo, usuarios)) {
                Modal.mensaje("Este correo ya está registrado.");
                return;
            }

            const nuevoUsuario = new Usuario(nombre, correo, telefono, contrasena);
            usuarios.push(nuevoUsuario);
            Usuario.guardarUsuarios(usuarios);

            Modal.mensaje("¡Registro exitoso! Bienvenido a nuestra comunidad TAGMED", () => Modal.cerrar(fondo));
        });
    }

    static login() {
        const fondo = Modal.crearFondo();
        const form = document.createElement('form');
        form.innerHTML = `
            <h2 style="text-align:center;">Iniciar sesión</h2>
            <input type="email" id="login-correo" placeholder="Correo electrónico" required>
            <input type="password" id="login-contrasena" placeholder="Contraseña" required>
            <button type="submit">Ingresar</button>
            <button type="button" id="cerrarLogin">Cancelar</button>
        `;

        Formulario.aplicarEstilos(form);
        fondo.appendChild(form);
        document.body.appendChild(fondo);

        form.querySelector('#cerrarLogin').addEventListener('click', () => Modal.cerrar(fondo));

        form.addEventListener('submit', e => {
            e.preventDefault();
            const correo = form.querySelector('#login-correo').value;
            const contrasena = form.querySelector('#login-contrasena').value;

            const usuarios = Usuario.obtenerUsuarios();
            const usuario = usuarios.find(u => u.correo === correo);

            if (!usuario) {
                Modal.cerrar(fondo);
                Modal.mensaje("Usuario no registrado, por favor regístrese", Formulario.registro);
            } else if (usuario.contrasena !== contrasena) {
                Modal.mensaje("Contraseña incorrecta, por favor inténtelo de nuevo o póngase en contacto con soporte.");
            } else {
                localStorage.setItem('usuarioRegistrado', JSON.stringify(usuario));
                Modal.mensaje("Inicio de sesión exitoso. ¡Bienvenido!", () => {
                    Modal.cerrar(fondo);
                    window.location.href = "planes.html";
                });
            }
        });
    }
}

// Eventos iniciales
document.querySelector('.iniciar-sesion').addEventListener('click', Formulario.login);
document.querySelector('.registrarse').addEventListener('click', Formulario.registro);
