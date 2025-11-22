export default function handler(req, res) {
  if (req.method === 'POST') {
    const body = req.body || {};
    return res.status(200).json({
      ok: true,
      mensagem: 'Recebi seus dados com sucesso.',
      recebido: body,
    });
  }

  // Se for GET (abrir no navegador)
  return res.status(200).json({
    ok: true,
    mensagem: 'API funcionando. Use POST para enviar dados.',
  });
}
