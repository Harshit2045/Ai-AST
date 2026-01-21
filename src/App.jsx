import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import LandingPage from './components/LandingPage'
import AiAst from './pages/AiAst'
import RagAst from './pages/RagAst'
import LlmAst from './pages/LlmAst'
import AgenticAst from './pages/AgenticAst'
import MlAst from './pages/MlAst'
import AiApiAst from './pages/AiApiAst'
import AiSupplyChainAst from './pages/AiSupplyChainAst'
import AiGovernanceAudit from './pages/AiGovernanceAudit'
import WebApiPentest from './pages/WebApiPentest'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/ai-ast" element={<AiAst />} />
          <Route path="/rag-ast" element={<RagAst />} />
          <Route path="/llm-ast" element={<LlmAst />} />
          <Route path="/agentic-ast" element={<AgenticAst />} />
          <Route path="/ml-ast" element={<MlAst />} />
          <Route path="/ai-api-ast" element={<AiApiAst />} />
          <Route path="/ai-supply-chain-ast" element={<AiSupplyChainAst />} />
          <Route path="/ai-governance-audit" element={<AiGovernanceAudit />} />
          <Route path="/web-api-pentest" element={<WebApiPentest />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

