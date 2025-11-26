import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UseStateExample from "./hooks/UseStateExample";
import UseEffectExample from "./hooks/UseEffectExample";
import UseContextExample from "./hooks/UseContextExample";
import UseRefExample from "./hooks/UseRefExample";
import UseReducerExample from "./hooks/UseReducerExample";
import UseMemoExample from "./hooks/UseMemoExample";
import UseCallbackExample from "./hooks/UseCallbackExample";
import UseLayoutEffectExample from "./hooks/UseLayoutEffectExample";
import UseImperativeHandleExample from "./hooks/UseImperativeHandleExample";
import UseDebugValueExample from "./hooks/UseDebugValueExample";
import UseIdExample from "./hooks/UseIdExample";
import CustomHookExample from "./hooks/CustomHookExample";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", height: "100vh" }}>
        {/* Sidebar */}
        <nav
          style={{
            width: "250px",
            background: "#282c34",
            color: "white",
            padding: "20px",
          }}
        >
          <h2 style={{ fontSize: "18px" }}>React Hooks</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><Link style={linkStyle} to="/use-state">useState</Link></li>
            <li><Link style={linkStyle} to="/use-effect">useEffect</Link></li>
            <li><Link style={linkStyle} to="/use-context">useContext</Link></li>
            <li><Link style={linkStyle} to="/use-ref">useRef</Link></li>
            <li><Link style={linkStyle} to="/use-reducer">useReducer</Link></li>
            <li><Link style={linkStyle} to="/use-memo">useMemo</Link></li>
            <li><Link style={linkStyle} to="/use-callback">useCallback</Link></li>
            <li><Link style={linkStyle} to="/use-layout-effect">useLayoutEffect</Link></li>
            <li><Link style={linkStyle} to="/use-imperative-handle">useImperativeHandle</Link></li>
            <li><Link style={linkStyle} to="/use-debug-value">useDebugValue</Link></li>
            <li><Link style={linkStyle} to="/use-id">useId</Link></li>
            <li><Link style={linkStyle} to="/custom-hook">Custom Hook</Link></li>
          </ul>
        </nav>

        {/* Main Content */}
        <main style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
          <Routes>
            <Route path="/use-state" element={<UseStateExample />} />
            <Route path="/use-effect" element={<UseEffectExample />} />
            <Route path="/use-context" element={<UseContextExample />} />
            <Route path="/use-ref" element={<UseRefExample />} />
            <Route path="/use-reducer" element={<UseReducerExample />} />
            <Route path="/use-memo" element={<UseMemoExample />} />
            <Route path="/use-callback" element={<UseCallbackExample />} />
            <Route path="/use-layout-effect" element={<UseLayoutEffectExample />} />
            <Route path="/use-imperative-handle" element={<UseImperativeHandleExample />} />
            <Route path="/use-debug-value" element={<UseDebugValueExample />} />
            <Route path="/use-id" element={<UseIdExample />} />
            <Route path="/custom-hook" element={<CustomHookExample />} />
            <Route path="*" element={<h2>Select a hook from sidebar</h2>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  display: "block",
  padding: "8px 0",
};

export default App;
