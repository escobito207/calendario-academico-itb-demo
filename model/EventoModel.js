class EventoModel {
  constructor() {
    this.claveStorage = 'calendario_itb_eventos';
    this.eventos = this.cargarEventos();
  }

  cargarEventos() {
    const guardados = localStorage.getItem(this.claveStorage);
    if (guardados) {
      return JSON.parse(guardados);
    }
    return [
      {
        id: '1',
        titulo: 'Entrega Actividad Práctica N.º 6',
        fecha: '2026-12-10',
        categoria: 'Tarea',
        descripcion: 'Subir arquitectura MVC y reporte PDF al EVA.'
      },
      {
        id: '2',
        titulo: 'Revisión de avance de titulación',
        fecha: '2026-12-15',
        categoria: 'Evento ITB',
        descripcion: 'Revisión del repositorio privado y demo pública.'
      }
    ];
  }

  guardarEnStorage() {
    localStorage.setItem(this.claveStorage, JSON.stringify(this.eventos));
  }

  obtenerTodos(categoria = 'Todas', busqueda = '') {
    const texto = busqueda.trim().toLowerCase();
    return this.eventos
      .filter((evento) => {
        const coincideCategoria = categoria === 'Todas' || evento.categoria === categoria;
        const coincideTexto =
          evento.titulo.toLowerCase().includes(texto) ||
          evento.descripcion.toLowerCase().includes(texto);
        return coincideCategoria && coincideTexto;
      })
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
  }

  obtenerPorId(id) {
    return this.eventos.find((evento) => evento.id === id);
  }

  agregar({ titulo, fecha, categoria, descripcion }) {
    const nuevo = {
      id: Date.now().toString(),
      titulo,
      fecha,
      categoria,
      descripcion
    };
    this.eventos.push(nuevo);
    this.guardarEnStorage();
  }

  actualizar(id, { titulo, fecha, categoria, descripcion }) {
    this.eventos = this.eventos.map((evento) =>
      evento.id === id ? { ...evento, titulo, fecha, categoria, descripcion } : evento
    );
    this.guardarEnStorage();
  }

  eliminar(id) {
    this.eventos = this.eventos.filter((evento) => evento.id !== id);
    this.guardarEnStorage();
  }
}
