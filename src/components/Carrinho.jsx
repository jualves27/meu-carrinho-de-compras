function Carrinho({ carrinho, removerDoCarrinho }) {
  const total = carrinho.reduce((soma, produto) => {
    return soma + Number(produto.preco)
  }, 0)

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Meu carrinho
      </h2>

      {carrinho.length === 0 ? (
        <p className="text-gray-500">
          Seu carrinho está vazio.
        </p>
      ) : (
        carrinho.map((produto, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b py-3"
          >
            <div>
              <p className="font-semibold">{produto.nome}</p>
              <p className="text-purple-600">
                R$ {Number(produto.preco).toFixed(2).replace('.', ',')}
              </p>
            </div>

            <button
              onClick={() => removerDoCarrinho(index)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
            >
                Remover
            </button>
          </div>
        ))
      )}

      <p className="text-xl font-bold mt-5">
        Total: R$ {total.toFixed(2).replace('.', ',')}
      </p>
    </div>
  )
}

export default Carrinho

