const btnIniciarSesion = document.querySelector('.iniciar-sesion');
const btnRegistrarse = document.querySelector('.registrarse');

class Marca {
    constructor(nombreMarca, direccion, nombreAdmin, telAdmin, telLocal, descripcion, horario, tags, contrasena, logo) {
        this.nombreMarca = nombreMarca;
        this.direccion = direccion;
        this.nombreAdmin = nombreAdmin;
        this.telAdmin = telAdmin;
        this.telLocal = telLocal;
        this.descripcion = descripcion;
        this.horario = horario;
        this.tags = tags; 
        this.contrasena = contrasena;
        this.logo = logo;
    }

    static obtenerMarcas() {
        return JSON.parse(localStorage.getItem('marcasRegistradas')) || [];
    }

    static guardarMarcas(marcas) {
        localStorage.setItem('marcasRegistradas', JSON.stringify(marcas));
    }

    static yaExiste(nombreMarca, marcas) {
        return marcas.some(m => m.nombreMarca === nombreMarca);
    }

    static validarLogin(nombreMarca, contrasena) {
        const marcas = Marca.obtenerMarcas();
        return marcas.find(m => m.nombreMarca === nombreMarca && m.contrasena === contrasena);
    }
}

let marcaRegistrada = {}; 


function crearFondoModal() {
    const fondo = document.createElement('div');
    fondo.style.position = 'fixed';
    fondo.style.top = '0';
    fondo.style.left = '0';
    fondo.style.width = '100vw';
    fondo.style.height = '100vh';
    fondo.style.backgroundColor = 'rgba(0,0,0,0.6)';
    fondo.style.display = 'flex';
    fondo.style.justifyContent = 'center';
    fondo.style.alignItems = 'center';
    fondo.style.zIndex = '1000';
    return fondo;
}

function aplicarEstilosFormulario(form) {
    form.style.backgroundColor = 'white';
    form.style.padding = '20px';
    form.style.borderRadius = '12px';
    form.style.display = 'flex';
    form.style.flexDirection = 'column';
    form.style.gap = '10px';
    form.style.width = '300px';
    form.style.boxShadow = '0 0 15px rgba(0,0,0,0.3)';
    form.querySelectorAll('input, button').forEach(el => {
        el.style.padding = '10px';
        el.style.borderRadius = '8px';
        el.style.border = '1px solid #ccc';
    });
    form.querySelectorAll('button').forEach(btn => {
        btn.style.backgroundColor = '#2ECC71';
        btn.style.color = 'white';
        btn.style.fontWeight = 'bold';
        btn.style.cursor = 'pointer';
    });
}

function cerrarModal(fondo) {
    document.body.removeChild(fondo);
}

function mostrarModalMensaje(mensaje, callback) {
    const fondo = crearFondoModal();
    const contenedor = document.createElement('div');
    contenedor.style.backgroundColor = 'white';
    contenedor.style.padding = '20px';
    contenedor.style.borderRadius = '12px';
    contenedor.style.textAlign = 'center';
    contenedor.style.width = '300px';
    contenedor.style.boxShadow = '0 0 15px rgba(0,0,0,0.3)';
    contenedor.innerHTML = `
        <p style="margin-bottom: 20px;">${mensaje}</p>
        <button id="cerrarModalMensaje" style="background-color:#2ECC71;color:white;padding:10px;border-radius:8px;border:none;cursor:pointer;">Aceptar</button>
    `;
    contenedor.querySelector('#cerrarModalMensaje').onclick = () => {
        document.body.removeChild(fondo);
        if (callback) callback();
    };
    fondo.appendChild(contenedor);
    document.body.appendChild(fondo);
}

function mostrarFormularioRegistroMarca() {
    const fondo = crearFondoModal();
    const form = document.createElement('form');
    form.innerHTML = `
        <h2 style="text-align:center;">Registro de Marca</h2>
        <input type="text" id="nombreMarca" placeholder="Nombre de la marca" required>
        <input type="text" id="direccion" placeholder="Dirección exacta" required>
        <input type="text" id="nombreAdmin" placeholder="Nombre del administrador" required>
        <input type="tel" id="telAdmin" placeholder="Teléfono del administrador" required>
        <input type="tel" id="telLocal" placeholder="Teléfono del local" required>
        <textarea id="descripcion" placeholder="Descripción de la marca" required style="resize:vertical; min-height:50px; border-radius:8px; border:1px solid #ccc; padding:10px;"></textarea>
        <input type="text" id="horario" placeholder="Horario de atención (ej: Martes a domingo de 5:00 PM a 11:00 PM)" required>
        <input type="text" id="tags" placeholder="Tags que identifiquen la marca (separados por coma)" required>
        <input type="password" id="contrasena" placeholder="Contraseña" required>
        <input type="password" id="confirmar" placeholder="Confirmar contraseña" required>
        <div id="drop-area" style="border: 2px dashed #2ECC71; border-radius: 12px; padding: 20px; text-align: center; color: #333;">
            <p>Por favor arrastre la imagen de su marca</p>
            <input type="file" id="logoInput" accept="image/*" style="display: none;">
            <img id="previewLogo" src="" alt="Vista previa del logo" style="max-width: 100px; margin-top: 10px; display: none;">
        </div>
        <button type="submit">Registrarse</button>
        <button type="button" id="cancelarRegistro">Cancelar</button>
    `;
    aplicarEstilosFormulario(form);
    fondo.appendChild(form);
    document.body.appendChild(fondo);
    form.querySelector('#cancelarRegistro').addEventListener('click', () => cerrarModal(fondo));
    const dropArea = form.querySelector('#drop-area');
    const logoInput = form.querySelector('#logoInput');
    const preview = form.querySelector('#previewLogo');
    dropArea.addEventListener('click', () => logoInput.click());
    dropArea.addEventListener('dragover', e => {
        e.preventDefault();
        dropArea.style.backgroundColor = '#f0fdf5';
    });
    dropArea.addEventListener('dragleave', () => {
        dropArea.style.backgroundColor = 'transparent';
    });
    dropArea.addEventListener('drop', e => {
        e.preventDefault();
        dropArea.style.backgroundColor = 'transparent';
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            mostrarVistaPrevia(file);
        }
    });
    logoInput.addEventListener('change', e => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            mostrarVistaPrevia(file);
        }
    });
    let logoBase64 = "";
    function mostrarVistaPrevia(file) {
        const reader = new FileReader();
        reader.onload = () => {
            logoBase64 = reader.result;
            preview.src = logoBase64;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
    form.addEventListener('submit', e => {
        e.preventDefault();
        const nombreMarca = document.getElementById('nombreMarca').value;
        const direccion = document.getElementById('direccion').value;
        const nombreAdmin = document.getElementById('nombreAdmin').value;
        const telAdmin = document.getElementById('telAdmin').value;
        const telLocal = document.getElementById('telLocal').value;
        const descripcion = document.getElementById('descripcion').value;
        const horario = document.getElementById('horario').value;
        const tags = document.getElementById('tags').value.split(',').map(t => t.trim()).filter(Boolean);
        const contrasena = document.getElementById('contrasena').value;
        const confirmar = document.getElementById('confirmar').value;
        if (contrasena !== confirmar) {
            mostrarModalMensaje("Las contraseñas no coinciden.");
            return;
        }
        let marcas = Marca.obtenerMarcas();
        if (Marca.yaExiste(nombreMarca, marcas)) {
            mostrarModalMensaje("Esta marca ya está registrada.");
            return;
        }
        const nuevaMarca = new Marca(nombreMarca, direccion, nombreAdmin, telAdmin, telLocal, descripcion, horario, tags, contrasena, logoBase64);
        marcas.push(nuevaMarca);
        Marca.guardarMarcas(marcas);
        cerrarModal(fondo);
        mostrarModalMensaje("¡Registro exitoso! Bienvenido a nuestra comunidad TAGMED");
    });
}

function mostrarFormularioLoginMarca() {
    const fondo = crearFondoModal();
    const form = document.createElement('form');
    form.innerHTML = `
        <h2 style="text-align:center;">Iniciar sesión</h2>
        <input type="text" id="loginMarca" placeholder="Nombre de la marca" required>
        <input type="password" id="loginPass" placeholder="Contraseña" required>
        <button type="submit">Ingresar</button>
        <button type="button" id="cancelarLogin">Cancelar</button>
    `;
    aplicarEstilosFormulario(form);
    fondo.appendChild(form);
    document.body.appendChild(fondo);
    form.querySelector('#cancelarLogin').addEventListener('click', () => cerrarModal(fondo));
    form.addEventListener('submit', e => {
        e.preventDefault();
        const loginMarca = document.getElementById('loginMarca').value;
        const loginPass = document.getElementById('loginPass').value;
        const marcas = Marca.obtenerMarcas();
        const marca = marcas.find(m => m.nombreMarca === loginMarca);
        if (!marca) {
            cerrarModal(fondo);
            mostrarModalMensaje("Usuario no registrado, ¿desea registrarse?", () => mostrarFormularioRegistroMarca());
        } else if (marca.contrasena !== loginPass) {
            mostrarModalMensaje("Contraseña incorrecta, por favor verifique sus datos o pongase en contacto con el chatbot");
        } else {
            cerrarModal(fondo);
            mostrarModalMensaje("Inicio de sesión exitoso. ¡Bienvenido!", () => {
                localStorage.setItem('marcaLogueada', JSON.stringify(marca));
                window.location.href = "perfil_marca.html";
            });
        }
    });
}

btnIniciarSesion.addEventListener('click', mostrarFormularioLoginMarca);
btnRegistrarse.addEventListener('click', mostrarFormularioRegistroMarca);
