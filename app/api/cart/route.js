import { NextResponse } from 'next/server';
import { MOCK_DATA } from '../data';

const globalCart = { items: [] };

function formatCart(cartObj) {
    let total_price = 0;
    cartObj.items.forEach(item => {
        let price = item.price;
        if (item.discount) {
            if (item.discount.includes("%")) {
                let p = parseInt(item.discount.replace("% OFF", ""));
                price = price - (price * p / 100);
            } else if (item.discount === "Buy 1 Get 1") {
                // simple mock
            }
        }
        item.item_total_price = price * item.quantity;
        total_price += item.item_total_price;
    });

    return {
        items: cartObj.items,
        total_price: total_price,
        total_discount: 0,
        final_price: total_price
    };
}

export async function GET() {
    return NextResponse.json(formatCart(globalCart));
}

export async function POST(req) {
    const body = await req.json();
    const itemId = body.itemId;
    const action = body.action;

    let itemDetails = null;
    MOCK_DATA.restaurants.forEach(r => {
        r.menu.forEach(item => {
            if (item.id === itemId) itemDetails = item;
        });
    });

    if (!itemDetails) return NextResponse.json({ error: "Item not found" }, { status: 404 });

    let existingItem = globalCart.items.find(i => i.id === itemId);

    if (action === "add") {
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            globalCart.items.push({ ...itemDetails, quantity: 1 });
        }
    } else if (action === "remove") {
        if (existingItem) {
            existingItem.quantity -= 1;
            if (existingItem.quantity <= 0) {
                globalCart.items = globalCart.items.filter(i => i.id !== itemId);
            }
        }
    } else if (action === "delete") {
        globalCart.items = globalCart.items.filter(i => i.id !== itemId);
    }

    return NextResponse.json({ status: "success", cart: formatCart(globalCart) });
}

export async function DELETE() {
    globalCart.items = [];
    return NextResponse.json({ status: "success", cart: formatCart(globalCart) });
}
