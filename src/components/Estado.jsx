// Estado.jsx — etiqueta de color para el estado de una recolección.
// Es un componente pequeño que recibe una prop "tipo" y muestra el texto correcto.

// Diccionario: la clave es el valor interno y el valor es el texto que ve el usuario.
const TEXTO = {
  pendiente: "Pendiente",
  recogido: "Recogido",
  cancelado: "Cancelado",
};

export default function Estado({ tipo }) {
  // La clase CSS es "estado pendiente", "estado recogido" o "estado cancelado".
  // Así cada tipo tiene su propio color
  return <span className={`estado ${tipo}`}>{TEXTO[tipo]}</span>;
}