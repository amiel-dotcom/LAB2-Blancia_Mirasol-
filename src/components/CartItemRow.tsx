import React from "react";
import { useAppState } from "./state/AppStateContext";
import { CHANGE_QUANTITY, REMOVE_ITEM } from "./state/actions";
import { CartItem } from "../types";

export default function CartItemRow({ item }: { item: CartItem}) {
    const { dispatch } = useAppState();

    return (
        <div className="cart-item-row">
        <img src={item.image} alt={item.name} className="cart-item-image" />

        <div className="cart-item-info">
            <p className="cart-item-name">{item.name}</p>
            <p className="cart-item-price">${item.price.toFixed(2)}</p>

            <div className="quantity-controls">
            <button
                onClick={() =>
                dispatch({ type: CHANGE_QUANTITY, payload: { id: item.id, delta: -1 } })
                }
            >
                -
            </button>
            <span>{item.quantity}</span>
            <button
                onClick={() =>
                dispatch({ type: CHANGE_QUANTITY, payload: { id: item.id, delta: 1 } })
                }
            >
                +
            </button>
            </div>
        </div>

        <button
            className="remove-button"
            onClick={() => dispatch({ type: REMOVE_ITEM, payload: item.id })}
        >
            Remove
        </button>
        </div>
    );
}