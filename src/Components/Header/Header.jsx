import React from 'react'
import './Header.css'

const Header = (props) => {
  return (
    <div className='header'>
        <h3>Wallet E1</h3>
        <h4>Balance: {props.balance}</h4>
    </div>
  )
}

export default Header
