import React,{useState} from 'react'
import './Debit.css'
import DebitList from './DebitList';

const Debit = (props) => {
    const [debitAmount, setDebitAmount] = useState([{amount: 0, details: ""},
    ]);
    const [inputAmount, setInputAmount] = useState({amount: "", details: ""});
    const [show, setShow] = useState(false);

    const handleAddDebit = () => {
        setShow(true);
    }

    const handleInputSubmit = (e) => {
        e.preventDefault();
        const updatedDebitAmount = [...debitAmount, inputAmount]
        setDebitAmount(updatedDebitAmount);
        setShow(false);
        setInputAmount({amount: "", details: ""});
        
        const amount = Number(inputAmount.amount) || 0;
        props.setBalance(prev => Number(prev) - amount);
    }

    return (
    <div className='debit-container'>
        <div className="heading-debit">
            <h4>Debit</h4>
            <p onClick={handleAddDebit}>+</p>
        </div>
        <div className="body-debit">
            <div className={`debit-input${show ? "": " hidden"}`}>
                <form action="submit">
                    <input type="number" placeholder='Enter Amount' value={inputAmount.amount} onChange={e=>setInputAmount({...inputAmount, amount: Number(e.target.value)})} />
                    <input type="text" placeholder='Enter Details' value={inputAmount.details} onChange={e=>setInputAmount({...inputAmount, details: (e.target.value)})} />
                    <button type='submit' onClick={handleInputSubmit}>Add</button>
                </form>
            </div>
            <DebitList debitAmount={debitAmount} />
        </div>
        <div className="debit-total">
           <h4>Total: -{debitAmount.reduce((total, item) => total + item.amount, 0)}</h4>
        </div>
    </div>
  )
}

export default Debit
