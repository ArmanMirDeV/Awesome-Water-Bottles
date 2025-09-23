import React from 'react';
import('./Cart.css')
const Cart = ({ cart, handleRemoveFromCart = { handleRemoveFromCart } }) => {
    return (
        <div className='cart-container' >
            {
                cart.map(bottle => <div key={bottle.id}>
                    <img src={bottle.img} alt="" />
                    <button onClick={() => handleRemoveFromCart(bottle.id)} >❌</button>
                </div>)
            }
        </div>
    );
};

export default Cart;