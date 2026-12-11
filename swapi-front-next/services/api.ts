const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type EndpointKey =
  | "films"
  | "people"
  | "planets"
  | "species"
  | "starships"
  | "vehicles";

export type FetchParams = {
  id?: string;
  order?: "asc" | "desc";
  all?: boolean;
  title?: string;
  name?: string;
  model?: string;
  characters?: boolean;
  planets?: boolean;
  starships?: boolean;
  vehicles?: boolean;
  species?: boolean;
  films?: boolean;
  residents?: boolean;
  people?: boolean;
  pilots?: boolean;
};

const endpointParamKeys: Record<EndpointKey, Array<keyof FetchParams>> = {
  films: [
    "title",
    "characters",
    "planets",
    "starships",
    "vehicles",
    "species",
    "all",
    "order",
  ],
  people: ["name", "films", "species", "starships", "vehicles", "all", "order"],
  planets: ["name", "residents", "films", "all", "order"],
  species: ["name", "people", "films", "all", "order"],
  starships: ["name", "model", "films", "pilots", "all", "order"],
  vehicles: ["name", "model", "films", "pilots", "all", "order"],
};

function buildQuery(endpoint: EndpointKey, params?: FetchParams) {
  const query = new URLSearchParams();

  if (!params) return "";

  const allowedKeys = endpointParamKeys[endpoint];
  for (const key of allowedKeys) {
    const value = params[key];

    if (value === undefined || value === null || value === "") continue;

    if (typeof value === "boolean") {
      if (value) query.set(String(key), "true");
      continue;
    }

    query.set(String(key), String(value));
  }

  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

export async function fetchEndpoint(
  endpoint: EndpointKey,
  params?: FetchParams,
) {
  const idSegment = params?.id ? `/${params.id}` : "";
  const query = buildQuery(endpoint, params);
  const url = `${API_URL}/${endpoint}${idSegment}${query}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Erro ao buscar dados");
  }

  return res.json();
}
