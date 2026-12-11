class CalendarioController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.view.bindGuardar((datos) => this.manejarGuardar(datos));
    this.view.bindCancelar(() => this.view.limpiarFormulario());
    this.view.bindFiltros(() => this.actualizarVista());
    this.view.bindAccionesLista(
      (id) => this.manejarEditar(id),
      (id) => this.manejarEliminar(id)
    );

    this.actualizarVista();
  }

  manejarGuardar(datos) {
    if (!datos.titulo || !datos.fecha) return;

    if (datos.id) {
      this.model.actualizar(datos.id, datos);
    } else {
      this.model.agregar(datos);
    }

    this.view.limpiarFormulario();
    this.actualizarVista();
  }

  manejarEditar(id) {
    const evento = this.model.obtenerPorId(id);
    if (evento) {
      this.view.llenarFormulario(evento);
    }
  }

  manejarEliminar(id) {
    this.model.eliminar(id);
    this.actualizarVista();
  }

  actualizarVista() {
    const { categoria, busqueda } = this.view.obtenerFiltros();
    const eventos = this.model.obtenerTodos(categoria, busqueda);
    this.view.renderizarEventos(eventos);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CalendarioController(new EventoModel(), new CalendarioView());
});
