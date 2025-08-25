import React from 'react'

const CreditList = (props) => {
  return (
    <ul className='credit-list'>
      {props.creditAmount
        .filter(item => item.amount !== 0)
        .map((item, index) => (
          <li key={index}>
            <p>{item.details}</p>
            <p>{item.amount}</p>
          </li>
        ))}
    </ul>
  )
}

export default CreditList
