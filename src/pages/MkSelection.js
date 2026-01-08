import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const visitantes = [
  { id: 1, nome: "Carlos Mendes" },
  { id: 2, nome: "Fernanda Lima" },
  { id: 3, nome: "Ricardo Alves" },
  { id: 4, nome: "Juliana Rocha" }
];

const MkSelection = () => {
  const [termo, setTermo] = useState("");
  const [listaVisivel, setListaVisivel] = useState(false);
  const [visitanteSelecionado, setVisitanteSelecionado] = useState(null);

  const navigate = useNavigate();

  const filtrados = visitantes.filter((v) =>
    v.nome.toLowerCase().includes(termo.toLowerCase())
  );

  const handleSelecionar = (visitante) => {
    setTermo(visitante.nome);
    setVisitanteSelecionado(visitante);
    setListaVisivel(false);
  };

  const handleConfirmar = (e) => {
    e.preventDefault();

    if (!visitanteSelecionado) {
      alert("Por favor, selecione seu nome da lista.");
      return;
    }

    // Futuro:
    // - registrar presença
    // - salvar visitante
    // - analytics

    navigate("/confirmado");
  };

  return (
    <div className="toten-screen">
      <div className="page page-center">

        <div className="page-icon">
          <FaUserCircle />
        </div>

        <h1>Convidado</h1>

        <p className="instruction">
          Digite e selecione seu nome.
        </p>

        <div className="select-box-container autocomplete">
          <input
            type="text"
            className="select-box"
            placeholder="Digite seu nome..."
            autoComplete="off"
            value={termo}
            onChange={(e) => {
              setTermo(e.target.value);
              setListaVisivel(true);
              setVisitanteSelecionado(null);
            }}
          />

          {listaVisivel && termo && (
            <ul className="lista-opcoes">
              {filtrados.length > 0 ? (
                filtrados.map((v) => (
                  <li key={v.id} onClick={() => handleSelecionar(v)}>
                    <div className="nome">{v.nome}</div>
                  </li>
                ))
              ) : (
                <li className="sem-resultado">
                  Nenhum visitante encontrado
                </li>
              )}
            </ul>
          )}
        </div>

        <div className="buttons-group">
          <button className="btn" onClick={handleConfirmar}>
            Confirmar
          </button>

          <Link className="btn secondary" to="/nao-praticante">
            Voltar
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MkSelection;
