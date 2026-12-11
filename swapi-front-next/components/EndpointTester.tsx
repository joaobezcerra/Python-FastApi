"use client";

import { EndpointKey, FetchParams, fetchEndpoint } from "@/services/api";
import { useState } from "react";

type FieldConfig = {
  key: keyof FetchParams;
  label: string;
  placeholder?: string;
};

type EndpointConfig = {
  idLabel: string;
  textFields?: FieldConfig[];
  includeFields?: FieldConfig[];
};

const endpoints: EndpointKey[] = [
  "films",
  "people",
  "planets",
  "species",
  "starships",
  "vehicles",
];

const endpointConfigs: Record<EndpointKey, EndpointConfig> = {
  films: {
    idLabel: "Id do filme",
    textFields: [{ key: "title", label: "Título", placeholder: "title" }],
    includeFields: [
      { key: "characters", label: "Characters" },
      { key: "planets", label: "Planets" },
      { key: "starships", label: "Starships" },
      { key: "vehicles", label: "Vehicles" },
      { key: "species", label: "Species" },
    ],
  },
  people: {
    idLabel: "Id da pessoa",
    textFields: [{ key: "name", label: "Nome", placeholder: "name" }],
    includeFields: [
      { key: "films", label: "Films" },
      { key: "species", label: "Species" },
      { key: "starships", label: "Starships" },
      { key: "vehicles", label: "Vehicles" },
    ],
  },
  planets: {
    idLabel: "Id do planeta",
    textFields: [{ key: "name", label: "Nome", placeholder: "name" }],
    includeFields: [
      { key: "residents", label: "Residents" },
      { key: "films", label: "Films" },
    ],
  },
  species: {
    idLabel: "Id da espécie",
    textFields: [{ key: "name", label: "Nome", placeholder: "name" }],
    includeFields: [
      { key: "people", label: "People" },
      { key: "films", label: "Films" },
    ],
  },
  starships: {
    idLabel: "Id da nave",
    textFields: [
      { key: "name", label: "Nome", placeholder: "name" },
      { key: "model", label: "Modelo", placeholder: "model" },
    ],
    includeFields: [
      { key: "films", label: "Films" },
      { key: "pilots", label: "Pilots" },
    ],
  },
  vehicles: {
    idLabel: "Id do veículo",
    textFields: [
      { key: "name", label: "Nome", placeholder: "name" },
      { key: "model", label: "Modelo", placeholder: "model" },
    ],
    includeFields: [
      { key: "films", label: "Films" },
      { key: "pilots", label: "Pilots" },
    ],
  },
};

export default function EndpointTester() {
  const [endpoint, setEndpoint] = useState<EndpointKey>("films");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [params, setParams] = useState<FetchParams>({ all: true });

  const config = endpointConfigs[endpoint];

  async function handleFetch() {
    setLoading(true);
    setError("");
    setData(null);

    try {
      const result = await fetchEndpoint(endpoint, params);
      setData(result);
    } catch (err) {
      setError("Erro ao buscar dados da API");
    } finally {
      setLoading(false);
    }
  }

  function summary() {
    const parts: string[] = [];

    if (params.id) parts.push(`id=${params.id}`);

    config.textFields?.forEach((field) => {
      const value = params[field.key];
      if (value) parts.push(`${field.label.toLowerCase()}=${value}`);
    });

    if (params.order) parts.push(`order=${params.order}`);
    if (params.all && !params.id) parts.push("all=true");

    const includeFlags = (config.includeFields || [])
      .filter((field) => params[field.key])
      .map((field) => field.label);

    if (includeFlags.length) parts.push(`inclui=${includeFlags.join(", ")}`);

    return parts.length ? parts.join(" • ") : "Sem parâmetros extras";
  }

  function handleParamChange<K extends keyof FetchParams>(
    key: K,
    value: FetchParams[K],
  ) {
    setParams((prev) => {
      const next: FetchParams = { ...prev, [key]: value };
      const active = endpointConfigs[endpoint];

      if (key === "id" && value) {
        active.textFields?.forEach((field) => {
          next[field.key] = undefined;
        });
      }

      if (active.textFields?.some((field) => field.key === key) && value) {
        next.id = undefined;
      }

      return next;
    });
  }

  function handleEndpointChange(ep: EndpointKey) {
    setEndpoint(ep);
    setParams({ all: true });
    setData(null);
    setError("");
  }

  return (
    <div className="tester-grid">
      <section className="panel">
        <div className="panel-title">
          <span>Configurar rota</span>
          <span className="panel-subtitle">/api/{endpoint}</span>
        </div>

        <div className="control-row">
          <select
            className="select"
            value={endpoint}
            onChange={(e) =>
              handleEndpointChange(e.target.value as EndpointKey)
            }
          >
            {endpoints.map((ep) => (
              <option key={ep} value={ep}>
                /{ep}
              </option>
            ))}
          </select>

          <div className="buttons">
            <button
              className="btn btn-primary"
              onClick={handleFetch}
              disabled={loading}
            >
              {loading ? "Testando..." : "Testar rota"}
            </button>
          </div>
        </div>

        <div className="summary">
          <strong>Resumo:</strong> {summary()}
        </div>

        <div className="divider" />

        <div className="form-grid">
          <label className="label">
            <span>Buscar todos</span>
            <input
              type="checkbox"
              checked={!!params.all}
              onChange={(e) => handleParamChange("all", e.target.checked)}
            />
          </label>

          <label className="label">
            <span>{config.idLabel}</span>
            <input
              className="input"
              type="text"
              placeholder="ex: 1"
              value={params.id || ""}
              onChange={(e) => handleParamChange("id", e.target.value)}
              disabled={config.textFields?.some((f) => params[f.key])}
            />
          </label>

          <label className="label">
            <span>Ordenação</span>
            <select
              className="select"
              value={params.order || ""}
              onChange={(e) =>
                handleParamChange(
                  "order",
                  e.target.value as FetchParams["order"],
                )
              }
            >
              <option value="">Padrão</option>
              <option value="asc">Ascendente</option>
              <option value="desc">Descendente</option>
            </select>
          </label>

          {config.textFields?.map((field) => (
            <label className="label" key={field.key as string}>
              <span>{field.label}</span>
              <input
                className="input"
                type="text"
                placeholder={field.placeholder || ""}
                value={(params[field.key] as string) || ""}
                onChange={(e) => handleParamChange(field.key, e.target.value)}
                disabled={!!params.id}
              />
            </label>
          ))}
        </div>

        {config.includeFields && config.includeFields.length > 0 && (
          <>
            <div className="divider" />
            <div className="label" style={{ gap: 10 }}>
              <strong>Incluir relações</strong>
              <div
                className="form-grid"
                style={{
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                }}
              >
                {config.includeFields.map((field) => (
                  <label className="checkbox-row" key={field.key as string}>
                    <input
                      type="checkbox"
                      checked={!!params[field.key]}
                      onChange={(e) =>
                        handleParamChange(field.key, e.target.checked)
                      }
                    />
                    {field.label}
                  </label>
                ))}
              </div>
            </div>
          </>
        )}
      </section>

      <section className="panel response-panel">
        <div className="panel-title">
          <span>Resposta</span>
          {loading && <span className="panel-subtitle">Carregando...</span>}
        </div>

        {error && (
          <div
            className="pill"
            style={{
              background: "rgba(248, 246, 113, 0.15)",
              borderColor: "rgba(248, 228, 113, 0.4)",
              color: "#fef9cd",
            }}
          >
            {error}
          </div>
        )}

        {data ? (
          <pre className="response-box">{JSON.stringify(data, null, 2)}</pre>
        ) : (
          <div className="placeholder-box">
            {loading
              ? "Carregando resposta..."
              : "Clique em 'Testar rota' para ver o retorno"}
          </div>
        )}
      </section>
    </div>
  );
}
