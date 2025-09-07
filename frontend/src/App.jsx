import React, { useState } from 'react';
import AnalysisTab from './components/AnalysisTab.jsx';
import HistoryTab from './components/HistoryTab.jsx';
import './App.css';

function App() {
  const [tab, setTab] = useState(0);
  return (
    <div className="app-container">
      <div className="header-title">Resume Analyzer</div>
      <div className="tabs">
        <button className={`tab-btn${tab===0?' active':''}`} onClick={()=>setTab(0)}>Live Resume Analysis</button>
        <button className={`tab-btn${tab===1?' active':''}`} onClick={()=>setTab(1)}>History</button>
      </div>
      {tab === 0 ? <AnalysisTab/> : <HistoryTab/>}
    </div>
  );
}
export default App;
