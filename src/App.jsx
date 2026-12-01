import { useState } from 'react'
import Produto from './components/Produto'
import Carrinho from './components/Carrinho'
import Checkout from './components/Checkout'

function App() {
  const [carrinho, setCarrinho] = useState([])

  const produtos = [
    { id: 1, nome: 'Fone Bluetooth', preco: 89.90 },
    { id: 2, nome: 'Mouse Gamer', preco: 59.90 },
    { id: 3, nome: 'Teclado Mecânico', preco: 149.90 },
    { id: 4, nome: 'Suporte para Notebook', preco: 45.00 },
  ]

  function adicionarAoCarrinho(produto) {
    setCarrinho([...carrinho, produto])
  }

  function removerDoCarrinho(index) {
    setCarrinho(carrinho.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-purple-50 p-8">
      <h1 className="text-3xl font-bold text-purple-800 text-center mb-8">
        Minha Loja
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {produtos.map((produto) => (
            <Produto
              key={produto.id}
              produto={produto}
              adicionarAoCarrinho={adicionarAoCarrinho}
            />
          ))}
        </div>

            <Carrinho
          carrinho={carrinho}
          removerDoCarrinho={removerDoCarrinho}
        />

        <Checkout />
      </div>
    </div>
  )
}

export default App