import React,{useState} from 'react'
import Header from './Components/Header/Header';
import Credit from './Components/Credit/Credit';
import Debit from './Components/Debit/Debit';
import './App.css';

const App = () => {
  const [balance, setBalance] = useState(0);
  
  return (
    <div className="app-container">
      <Header balance={balance}/>
      <div className="main-content">
        <Credit balance={balance} setBalance={setBalance}/>
        <Debit balance={balance} setBalance={setBalance}/>
      </div>
    </div>
  )
}

export default App
