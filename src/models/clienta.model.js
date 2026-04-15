function sanitizeClienta(clienta) {
  return {
    _id: clienta._id,
    nombre: clienta.nombre,
    edad: clienta.edad,
    telefono: clienta.telefono,
    tecnicaFavorita: clienta.tecnicaFavorita,
    createdAt: clienta.createdAt,
    updatedAt: clienta.updatedAt,
  };
}

module.exports = { sanitizeClienta };
