import { useState } from 'react'

function Checkout() {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState(false)

  function finalizarCompra(e) {
    e.preventDefault()

    if (nome.trim() === '') {
      setErro('Por favor, digite seu nome.')
      setSucesso(false)
      return
    }

    setErro('')
    setSucesso(true)
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Finalizar compra
      </h2>

      <form onSubmit={finalizarCompra}>
        <label className="block font-semibold mb-2">
          Seu nome:
        </label>

        <input
          type="text"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value)
            setErro('')
            setSucesso(false)
          }}
          placeholder="Digite seu nome"
          className={`w-full p-3 rounded-lg border ${
            erro ? 'border-red-500' : 'border-gray-300'
          }`}
        />

        {erro && (
          <p className="text-red-500 mt-2">{erro}</p>
        )}

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg mt-4"
        >
          Finalizar pedido
        </button>

        {sucesso && (
          <p className="text-green-600 font-semibold mt-3">
            Compra finalizada com sucesso! Obrigada, {nome}!
          </p>
        )}
      </form>
    </div>
  )
}

export default Checkout
