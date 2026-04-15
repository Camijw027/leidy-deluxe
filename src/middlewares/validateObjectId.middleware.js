const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function validateObjectId(req, _res, next) {
  if (!uuidPattern.test(String(req.params.id || ''))) {
    const error = new Error('El id enviado no es valido.');
    error.statusCode = 400;
    return next(error);
  }

  return next();
}

module.exports = { validateObjectId };
