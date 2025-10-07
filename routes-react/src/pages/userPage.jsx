import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function UserPage() {
  const { id } = useParams(); // pega o ID da URL
  const navigate = useNavigate(); // cria a função de navegação

  useEffect(() => {
    if (Number(id) > 100) { // se id for maior que 100
      navigate("/"); // redireciona para a página inicial
    }
  }, [id, navigate]);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Página do Usuário</h1>
      <p>ID do usuário: {id}</p>
    </div>
  );
}
