class CalendarioView {
  constructor() {
    this.form = document.getElementById('form-evento');
    this.tituloForm = document.getElementById('titulo-form');
    this.inputId = document.getElementById('evento-id');
    this.inputTitulo = document.getElementById('titulo');
    this.inputFecha = document.getElementById('fecha');
    this.inputCategoria = document.getElementById('categoria');
    this.inputDescripcion = document.getElementById('descripcion');
    this.btnGuardar = document.getElementById('btn-guardar');
    this.btnCancelar = document.getElementById('btn-cancelar');
    this.filtroCategoria = document.getElementById('filtro-categoria');
    this.filtroBusqueda = document.getElementById('filtro-busqueda');
    this.listaEventos = document.getElementById('lista-eventos');
  }

  formatearFecha(fechaISO) {
    if (!fechaISO) return '';
    const [anio, mes, dia] = fechaISO.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  renderizarEventos(eventos) {
    if (eventos.length === 0) {
      this.listaEventos.innerHTML = '<p class="vacio">No hay eventos para mostrar.</p>';
      return;
    }

    this.listaEventos.innerHTML = eventos
      .map(
        (evento) => `
        <article class="tarjeta">
          <div class="tarjeta-cabecera">
            <strong>${this.escaparHTML(evento.titulo)}</strong>
            <span class="etiqueta">${this.escaparHTML(evento.categoria)}</span>
          </div>
          <p class="fecha">Fecha: ${this.formatearFecha(evento.fecha)}</p>
          <p>${this.escaparHTML(evento.descripcion || 'Sin descripción')}</p>
          <div class="acciones-tarjeta">
            <button type="button" class="btn-editar" data-id="${evento.id}">Editar</button>
            <button type="button" class="btn-eliminar eliminar" data-id="${evento.id}">Eliminar</button>
          </div>
        </article>
      `
      )
      .join('');
  }

  obtenerDatosFormulario() {
    return {
      id: this.inputId.value,
      titulo: this.inputTitulo.value.trim(),
      fecha: this.inputFecha.value,
      categoria: this.inputCategoria.value,
      descripcion: this.inputDescripcion.value.trim()
    };
  }

  obtenerFiltros() {
    return {
      categoria: this.filtroCategoria.value,
      busqueda: this.filtroBusqueda.value
    };
  }

  llenarFormulario(evento) {
    this.inputId.value = evento.id;
    this.inputTitulo.value = evento.titulo;
    this.inputFecha.value = evento.fecha;
    this.inputCategoria.value = evento.categoria;
    this.inputDescripcion.value = evento.descripcion;
    this.tituloForm.textContent = 'Editar evento';
    this.btnGuardar.textContent = 'Actualizar evento';
    this.btnCancelar.classList.remove('oculto');
  }

  limpiarFormulario() {
    this.form.reset();
    this.inputId.value = '';
    this.tituloForm.textContent = 'Agregar evento';
    this.btnGuardar.textContent = 'Guardar evento';
    this.btnCancelar.classList.add('oculto');
  }

  bindGuardar(handler) {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      handler(this.obtenerDatosFormulario());
    });
  }

  bindCancelar(handler) {
    this.btnCancelar.addEventListener('click', () => handler());
  }

  bindFiltros(handler) {
    this.filtroCategoria.addEventListener('change', () => handler());
    this.filtroBusqueda.addEventListener('input', () => handler());
  }

  bindAccionesLista(onEditar, onEliminar) {
    this.listaEventos.addEventListener('click', (e) => {
      const id = e.target.dataset.id;
      if (!id) return;
      if (e.target.classList.contains('btn-editar')) {
        onEditar(id);
      } else if (e.target.classList.contains('btn-eliminar')) {
        onEliminar(id);
      }
    });
  }
}
