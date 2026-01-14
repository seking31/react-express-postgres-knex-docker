import React, { useEffect, useState } from "react";

import logoRise360 from "./logo-rise-360.svg";
import logoRiseCom from "./logo-rise-com.svg";
import "./App.css";

import type { KnowledgeCheckBlockData } from "./types/types";
import { fetchKnowledgeCheckBlocks } from "./services/knowledgeCheckBlocks.service";
import KnowledgeCheckBlock from "./components/KnowledgeCheckBlock/KnowledgeCheckBlock";
import { ErrorBoundary } from "./components/ErrorBoundary";

type LoadingState =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: KnowledgeCheckBlockData[] };

function App() {
  const [state, setState] = useState<LoadingState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        const data = await fetchKnowledgeCheckBlocks();
        if (!cancelled) {
          setState({ status: "success", data });
        }
      } catch (error) {
        if (!cancelled) {
          setState({ status: "error", error: error as Error });
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, []);

  const hasData = state.status === "success" && state.data.length > 0;

  return (
    <div className="App">
      <header className="App-header">
        <img src={logoRiseCom} className="App-logo" alt="Rise.com logo" />
        <h1>Rise Tech Challenge</h1>
        <img src={logoRise360} className="App-logo" alt="Rise 360 logo" />
      </header>

      <section className="App-section">
        {state.status === "loading" && <p>Loading…</p>}

        {state.status === "error" && (
          <p className="error">{state.error.message}</p>
        )}

        {state.status === "success" && state.data.length === 0 && (
          <p>No knowledge check blocks found.</p>
        )}

        <div className="App-code">
          {state.status === "success" && hasData && (
            <ErrorBoundary>
              <KnowledgeCheckBlock data={state.data} />
            </ErrorBoundary>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
