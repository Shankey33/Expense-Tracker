import React,{useState} from 'react'
import './Credit.css'
import CreditList from './CreditList';

const Credit = (props) => {
    const [creditAmount, setCreditAmount] = useState([{amount: 0, details: ""},
    ]);
    const [inputAmount, setInputAmount] = useState({amount: "", details: ""});
    const [show, setShow] = useState(false);

    const handleAddCredit = () => {
        setShow(true);
    }

    const handleInputSubmit = (e) => {
        e.preventDefault();
        const updatedCreditAmount = [...creditAmount, inputAmount];
        setCreditAmount(updatedCreditAmount);
        setShow(false);
        setInputAmount({amount: "", details: ""});
        
        const amount = Number(inputAmount.amount) || 0;
        props.setBalance(prev => Number(prev) + amount);
    }

    
    return (
    <div className='credit-container'>
        <div className="heading-credit">
            <h4>Credit</h4>
            <p onClick={handleAddCredit}>+</p>
        </div>
        <div className="body-credit">
            <div className={`credit-input${show ? "": " hidden"}`}>
                <form action="submit">
                    <input type="number" placeholder='Enter Amount' value={inputAmount.amount} onChange={e=>setInputAmount({...inputAmount, amount: Number(e.target.value)})} />
                    <input type="text" placeholder='Enter Details' value={inputAmount.details} onChange={e=>setInputAmount({...inputAmount, details: (e.target.value)})} />
                    <button type='submit' onClick={handleInputSubmit}>Add</button>
                </form>
            </div>
            <CreditList creditAmount={creditAmount} />
        </div>
        <div className="credit-total">
            <h4>Total: +{creditAmount.reduce((total, item) => total + item.amount, 0)}</h4>
        </div>
    </div>
  )
}

export default Credit
