import EndpointTester from "@/components/EndpointTester";

export default function TesterPage() {
  return (
    <main className="app-shell" style={{ paddingTop: 12 }}>
      <h1 className="hero-title" style={{ marginBottom: 8 }}>
        Console de Testes
      </h1>
      <p className="hero-subtitle" style={{ marginBottom: 14 }}>
        Ajuste parâmetros, dispare requisições e veja a resposta lado a lado.
      </p>
      <EndpointTester />
    </main>
  );
}
