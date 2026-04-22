function status(request, response) {
  response.status(200).json({ chave: "Passou!" });
}

export default status;
