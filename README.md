# 💊 API de Medicamentos

API desenvolvida em Node.js com TypeScript para cadastro e gerenciamento de medicamentos.

## Tecnologias utilizadas

* Node.js
* Express
* TypeScript
* ts-node-dev

---

## Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar o projeto

```bash
npm run dev
```

Servidor rodando em:
http://localhost:3000

---

## Rotas da API

### 🔹 Criar medicamento

POST /api/medicamentos

```json
{
  "nome": "Dipirona",
  "principioAtivo": "Dipirona sódica",
  "laboratorio": "EMS",
  "dosagem": "500mg",
  "formaFarmaceutica": "Comprimido",
  "categoria": "Analgésico",
  "tarja": "Sem tarja",
  "necessitaReceita": false
}
```

---

### 🔹 Listar medicamentos

GET /api/medicamentos

---

### 🔹 Buscar por ID

GET /api/medicamentos/:id

---

### 🔹 Atualizar medicamento

PUT /api/medicamentos/:id

---

### 🔹 Deletar medicamento

DELETE /api/medicamentos/:id

---


## 👩‍💻 Autor(a)

Ane Carolina Mendes
