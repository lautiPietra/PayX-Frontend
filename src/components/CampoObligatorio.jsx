// Marcas de campo obligatorio, iguales en todos los formularios (estilos en index.css).
// Solo son visuales: las validaciones de cada formulario no cambian.

// Asterisco rojo para poner al lado de la etiqueta de un campo obligatorio.
export function Asterisco() {
    return <span className="obligatorio" aria-hidden="true">*</span>;
}

// Asterisco dentro del campo, para los formularios que no tienen etiqueta (solo placeholder), como Login y
// Registro. Va dentro de un ".input-group" con la clase "campo-requerido", al lado del icono de la izquierda.
export function MarcaObligatorio() {
    return <span className="marca-obligatorio" aria-hidden="true">*</span>;
}

// Aclaracion que va una vez por formulario.
export function LeyendaObligatorios() {
    return (
        <p className="leyenda-obligatorios">
            Los campos marcados con <span className="obligatorio" aria-hidden="true">*</span> son obligatorios
        </p>
    );
}
