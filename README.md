# Python-FastApi-SWAPI

API em Python FastAPI que consome a SWAPI (Star Wars API) com arquitetura DDD.

## Descrição

Este projeto é um backend em Python que expõe, por meio do FastAPI, uma camada de consulta sobre a SWAPI. Em vez de repassar as respostas cruas da API pública, o serviço normaliza os dados em entidades de domínio e permite que o cliente decida, a cada requisição, quais relacionamentos devem ser resolvidos. Cada recurso (films, people, planets, species, starships e vehicles) aceita filtros nativos da SWAPI, como `id` e `name`/`title`, além de flags de expansão por relacionamento e da flag `all`, que hidrata todos os relacionamentos de uma só vez. O parâmetro `order` ordena o resultado de forma ascendente ou descendente. A expansão sob demanda evita buscas desnecessárias à API de origem quando o cliente precisa apenas dos dados do recurso principal.

A organização do código segue DDD em camadas. A camada `domain` concentra as entidades e o contrato do repositório de usuário. A camada `application` contém o `BaseSwapiService`, responsável pelas chamadas HTTP e pelo cache, e um service por recurso, que monta os parâmetros de busca, instancia os DTOs e hidrata as entidades. A camada `interfaces` reúne controllers, DTOs e query params, enquanto a `infrastructure` fornece o cache em memória e a implementação MySQL do repositório de usuário. Como o cache em memória usa TTL de 300 segundos, requisições repetidas dentro dessa janela não geram novas chamadas à SWAPI. A consequência é que o cache vale por processo e não é compartilhado entre instâncias.

A API publica ainda o endpoint `/health` para verificação de disponibilidade e libera CORS para `http://localhost:3000`, origem usada pelo front-end Next.js incluído em `swapi-front-next`, que serve como testador interativo dos endpoints. A documentação interativa gerada pelo FastAPI fica em `/docs`. A suíte de testes unitários cobre todos os services e o healthcheck usando mocks de `requests.get`, de modo que a execução não depende da disponibilidade da SWAPI.

## Comandos para rodar aplicação

### Windows

```bash
python -m venv venv
```

```bash
.\venv\Scripts\Activate.ps1
```

```bash
pip install -r requirements.txt
```

```bash
uvicorn app.main:app --reload
```

---

## Linux

```bash
python3 -m venv venv
```

```bash
source venv/bin/activate
```

```bash
pip install -r requirements.txt
```

```bash
uvicorn app.main:app --reload
```

---

## Testes

Este projeto possui cobertura completa de testes unitários para todos os endpoints.

### Executar Testes

**Windows (PowerShell):**

```bash
.\run_tests.ps1
```

**Linux/Mac:**

```bash
chmod +x run_tests.sh
./run_tests.sh
```

**Manual:**

```bash
pytest
```

### Cobertura de Testes

Para ver o relatório de cobertura:

```bash
pytest --cov=app --cov-report=html
```

Depois abra `htmlcov/index.html` no navegador.

### Endpoints Testados

- ✅ `/films/` - Filmes
- ✅ `/people/` - Personagens
- ✅ `/planets/` - Planetas
- ✅ `/species/` - Espécies
- ✅ `/starships/` - Naves
- ✅ `/vehicles/` - Veículos
- ✅ `/health` - Healthcheck

Veja mais detalhes em [tests/README.md](tests/README.md)
