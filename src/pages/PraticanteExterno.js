import { useState, useRef, useLayoutEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { FaUserCircle } from "react-icons/fa";
import "./css/PraticanteExterno.css";

const usuariosExternos = [
  { id: 1, nome: "Pedro Santos", regional: "Regional Sul" },
  { id: 2, nome: "Larissa Costa", regional: "Regional Norte" },
  { id: 3, nome: "Bruno Ferreira", regional: "Regional Leste" },
  { id: 4, nome: "Camila Araujo", regional: "Regional Oeste" }
];

const PraticanteExterno = () => {
  const [termo, setTermo] = useState("");
  const [listaVisivel, setListaVisivel] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  const inputRef = useRef(null);

  const [overlayStyle, setOverlayStyle] = useState({
    top: 0,
    left: 0,
    width: 0
  });

  const navigate = useNavigate();

  const usuariosFiltrados = usuariosExternos.filter((u) =>
    u.nome.toLowerCase().includes(termo.toLowerCase())
  );

  const handleSelecionar = (usuario) => {
    setTermo(usuario.nome);
    setUsuarioSelecionado(usuario);
    setListaVisivel(false);
  };

  const handleConfirmar = (e) => {
    e.preventDefault();

    if (!usuarioSelecionado) {
      alert("Por favor, selecione um nome da lista.");
      return;
    }

    // Futuro:
    // - registrar presença como praticante externo
    // - salvar regional de origem
    // - analytics

    navigate("/confirmado");
  };

  /* POSICIONA OVERLAY */
  useLayoutEffect(() => {
    if (listaVisivel && inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();

      setOverlayStyle({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  }, [listaVisivel, termo]);

  return (
    <div className="toten-screen">
      <div className="page page-center" id="menu">

        <div className="page-icon">
          <FaUserCircle />
        </div>

        <h1>Praticante Externo</h1>

        <p className="instruction">
          Digite e selecione seu nome.
        </p>

        <div className="select-box-container autocomplete">
          <input
            ref={inputRef}
            type="text"
            className="select-box"
            placeholder="Digite seu nome..."
            autoComplete="off"
            value={termo}
            onChange={(e) => {
              setTermo(e.target.value);
              setListaVisivel(true);
              setUsuarioSelecionado(null);
            }}
            onFocus={() => termo && setListaVisivel(true)}
          />

          {listaVisivel && termo &&
            createPortal(
              <ul
                className="lista-opcoes overlay"
                style={{
                  top: overlayStyle.top,
                  left: overlayStyle.left,
                  width: overlayStyle.width
                }}
              >
                {usuariosFiltrados.length > 0 ? (
                  usuariosFiltrados.map((u) => (
                    <li
                      key={u.id}
                      onClick={() => handleSelecionar(u)}
                    >
                      <div className="nome">{u.nome}</div>
                      <div className="regional">{u.regional}</div>
                    </li>
                  ))
                ) : (
                  <li className="sem-resultado">
                    Nenhum usuário encontrado
                  </li>
                )}
              </ul>,
              document.getElementById("overlay-root")
            )
          }
        </div>

        <div className="buttons-group">
          <button className="btn" onClick={handleConfirmar}>
            Confirmar
          </button>

          <Link className="btn secondary" to="/">
            Voltar
          </Link>
        </div>

      </div>
    </div>
  );
};

export default PraticanteExterno;
