import React, { use, useEffect, useState } from 'react';
import Bottle from '../bottle/Bottle';
import './Bottles.css'
import { addIdToStoredCart, getStoredCart, removeFromCart } from '../../utilities/localstorage';
import Cart from '../Cart/Cart';

const Bottles = ({ bottlesPromise }) => {

    const [cart, setCart] = useState([]);

    const bottles = use(bottlesPromise);


    // useEffect 

    useEffect(() => {
        const storedCartIds = getStoredCart();
        // console.log(storedCartIds, bottles);

        const storedCart = [];

        for (const id of storedCartIds) {
            // console.log(id);

            const cartBottle = bottles.find(bottle => bottle.id === id);
            if (cartBottle) {
                storedCart.push(cartBottle);
            }
        }
        console.log("stored Cart", storedCart);
        setCart(storedCart);



    }, [bottles])

    const handleAddToCart = (bottle) => {
        // console.log('Bottle will be added to the cart.', bottle);

        const newCart = [...cart, bottle];
        setCart(newCart);


        // save the bottle id in the storage

        addIdToStoredCart(bottle.id);



    }

    const handleRemoveFromCart = id => {
        console.log('remove item from the cart.', id);

        const remainingCart = cart.filter(bottle => bottle.id !==id );
        setCart(remainingCart);
        removeFromCart(id);
    }

    // console.log(bottles)

    return (
        <div >
            <h3>Bottles: {bottles.length} </h3>
            <p>Added to cart: {cart.length} </p>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart} >   </Cart>
            <div className='bottles-container' >
                {
                    bottles.map(bottle =>
                        <Bottle
                            key={bottle.id}
                            bottle={bottle}
                            handleAddToCart={handleAddToCart}
                        ></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;