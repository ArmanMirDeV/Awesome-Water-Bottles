import React, { use, useEffect, useState } from 'react';
import Bottle from '../bottle/Bottle';
import './Bottles.css'
import { addIdToStoredCart, getStoredCart } from '../../utilities/localstorage';

const Bottles = ({ bottlesPromise }) => {

    const [cart, setCart] = useState([])

    const bottles = use(bottlesPromise);


    // useEffect 

    useEffect(() => {
        const storedCartIds = getStoredCart();
        // console.log(storedCartIds, bottles);

        const storedCart = [];
        
        for (const id of storedCartIds) {
            // console.log(id);

            const cartBottle = bottles.find(bottle => bottle.id === id);
            if(cartBottle){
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

    // console.log(bottles)

    return (
        <div >
            <h3>Bottles: {bottles.length} </h3>
            <p>Added to cart: {cart.length} </p>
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