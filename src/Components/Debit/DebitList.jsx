import React from 'react'

const DebitList = (props) => {
  return (
    <ul className='debit-list'>
      {props.debitAmount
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

export default DebitList