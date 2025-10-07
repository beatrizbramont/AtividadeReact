import React, { useState } from 'react';
import './buscadorDeCep.css';

const BuscadorDeCEP = () => {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const validarCEP = (valor) => /^[0-9]{8}$/.test(valor);

  const buscarCEP = async () => {
    setErro('');
    setEndereco(null);

    if (!validarCEP(cep)) {
      setErro('CEP inválido. Digite exatamente 8 números.');
      return;
    }

    setCarregando(true);

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        setErro('CEP não encontrado.');
      } else {
        setEndereco(dados);
      }
    } catch (err) {
      setErro('Erro ao buscar o CEP.');
    } finally {
      setCarregando(false);
    }
  };

  const limpar = () => {
    setCep('');
    setEndereco(null);
    setErro('');
  };

  const handleChange = (e) => {
    const valor = e.target.value;
    if (/^\d*$/.test(valor)) {
      setCep(valor);
    }
  };

  return (
    <div className="buscador-container">
      <h2>Buscador de CEP</h2>
      <input
        type="text"
        placeholder="Digite o CEP (somente números)"
        value={cep}
        onChange={handleChange}
        maxLength={8}
      />
      <div className="botoes">
        <button onClick={buscarCEP}>Buscar</button>
        <button onClick={limpar} className="btn-limpar">Limpar</button>
      </div>

      {carregando && <p>Carregando...</p>}
      {erro && <p className="erro">{erro}</p>}

      {endereco && (
        <div className="resultado">
          <p><strong>Logradouro:</strong> {endereco.logradouro}</p>
          <p><strong>Bairro:</strong> {endereco.bairro}</p>
          <p><strong>Cidade:</strong> {endereco.localidade}</p>
          <p><strong>Estado:</strong> {endereco.uf}</p>
        </div>
      )}
    </div>
  );
};

export default BuscadorDeCEP;