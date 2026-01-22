import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cardItems, setCardItems }) => {
    const getTotalUnits = () =>
        cardItems.reduce((total, item) => total + item.quantity, 0);

    const getTotalPrice = () =>
        cardItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

    function increaseQty(item) {
        if (item.quantity >= item.product.stock) return;

        const updatedItems = cardItems.map((i) =>
            i.product._id === item.product._id
                ? { ...i, quantity: i.quantity + 1 }
                : i
        );

        setCardItems(updatedItems);
    }

    function decreaseQty(item) {
        if (item.quantity <= 1) return;

        const updatedItems = cardItems.map((i) =>
            i.product._id === item.product._id
                ? { ...i, quantity: i.quantity - 1 }
                : i
        );

        setCardItems(updatedItems);
    }

    function deleteItem(item) {
        const confirmDelete = window.confirm(`Remove "${item.product.name}" from your cart?`);
        if (!confirmDelete) return;

        const updatedItems = cardItems.filter(i => i.product._id !== item.product._id);
        setCardItems(updatedItems);
    }


    return (

        <div className="container container-fluid">
            <h2 className="mt-5">
                Your Cart: <b>{cardItems.length} items</b>
            </h2>

            <div className="row d-flex justify-content-between">
                <div className="col-12 col-lg-8">
                    {cardItems.length === 0 ? (
                        <p className="mt-4">Your cart is empty.</p>
                    ) : (
                        cardItems.map((item, index) => (
                            <div key={index}>
                                <hr />
                                <div className="cart-item">
                                    <div className="row">
                                        <div className="col-4 col-lg-3">
                                            <img
                                                src={item.product.images[0].image}
                                                alt={item.product.name}
                                                height="90"
                                                width="115"
                                            />
                                        </div>

                                        <div className="col-5 col-lg-3">
                                            <Link to={'/product/' + item.product._id}   >
                                                {item.product.name}


                                            </Link>

                                        </div>
                                        <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                                            <p id="card_item_price">${item.price}</p>
                                        </div>

                                        <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                                            <div className="stockCounter d-inline">
                                                <span className="btn btn-danger minus" onClick={() => decreaseQty(item)}
                                                    disabled={item.quantity <= 1}
                                                >-</span>
                                                <input
                                                    type="number"
                                                    className="form-control count d-inline"
                                                    value={item.quantity}
                                                    onChange={(e) => updateQty(item, parseInt(e.target.value))}
                                                    min="1"
                                                    max={item.product.stock}
                                                />


                                                <span className="btn btn-primary plus"
                                                    onClick={() => increaseQty(item)}
                                                    disabled={item.quantity >= item.product.stock}
                                                >+</span>

                                            </div>
                                        </div>

                                        <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                                            <i
                                                id="delete_cart_item"
                                                className="fa fa-trash btn btn-danger"
                                                onClick={() => deleteItem(item)}

                                            ></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="col-12 col-lg-3 my-4">
                    <div id="order_summary">
                        <h4>Order Summary</h4>
                        <hr />
                        <p>
                            Subtotal:{' '}
                            <span className="order-summary-values">
                                {getTotalUnits()} (Units)
                            </span>
                        </p>
                        <p>
                            Est. total:{' '}
                            <span className="order-summary-values">${getTotalPrice()}</span>
                        </p>
                        <hr />
                        <button id="checkout_btn" className="btn btn-primary btn-block">
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;