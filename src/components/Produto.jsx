function Produto({ produto, adicionarAoCarrinho }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-gray-800">
        {produto.nome}
      </h2>

      <p className="text-purple-600 font-semibold mt-2">
        R$ {produto.preco.toFixed(2)}
      </p>

      <button
        onClick={() => adicionarAoCarrinho(produto)}
        className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg"
      >
        Adicionar ao carrinho
      </button>
    </div>
  )
}

export default Produto
