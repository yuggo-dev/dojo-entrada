import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./css/VisitanteRegistro.css";


const VisitanteRegistro = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome_completo: "",
    data_nascimento: "",
    apresentante: "",
    celular: "",
    endereco: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nome_completo || !form.data_nascimento) {
      alert("Por favor, preencha os campos obrigatórios.");
      return;
    }

    // FUTURO:
    // - enviar para backend
    // - cadastrar visitante
    // - registrar presença automaticamente
    // - salvar no banco

    console.log("Visitante cadastrado:", form);

    navigate("/confirmado");
  };

  return (
    <div className="toten-screen">
      <div className="page page-top" id="form-visitante">
        <h1>Registro de Visitante</h1>

        <p className="instruction">
          Por favor, preencha os dados abaixo.
        </p>

        <form className="form-visitante" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nome_completo">Nome completo</label>
            <input
              type="text"
              id="nome_completo"
              name="nome_completo"
              value={form.nome_completo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="data_nascimento">Data de nascimento</label>
            <input
              type="date"
              id="data_nascimento"
              name="data_nascimento"
              value={form.data_nascimento}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="apresentante">
              Quem apresentou a Mahikari
            </label>
            <input
              type="text"
              id="apresentante"
              name="apresentante"
              value={form.apresentante}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="celular">Celular</label>
            <input
              type="tel"
              id="celular"
              name="celular"
              placeholder="(00) 00000-0000"
              value={form.celular}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="endereco">Endereço</label>
            <input
              type="text"
              id="endereco"
              name="endereco"
              value={form.endereco}
              onChange={handleChange}
            />
          </div>

          <div className="buttons-group">
            <button type="submit" className="btn primary">
              Enviar
            </button>

            <Link className="btn secondary" to="/nao-praticante">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VisitanteRegistro;
