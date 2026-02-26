import {
    MENU_PRICES,
    DOUBLE_DISCOUNT_ITEMS,
    MEMBER_DISCOUNT_RATE,
    DOUBLE_ORDER_DISCOUNT_RATE,
} from "./menu";
import { Order, PriceBreakdown } from "./type";

export function calculateSubtotal(order: Order): number {
    return order.items.reduce((sum, { item, quantity }) => {
        return sum + MENU_PRICES[item] * quantity;
    }, 0);
}

export function calculateDoubleOrderDiscount(
    order: Order,
    subtotal: number
): number {
    const hasDoubleDiscount = order.items.some(
        ({ item, quantity }) => DOUBLE_DISCOUNT_ITEMS.has(item) && quantity >= 2
    );
    return hasDoubleDiscount ? subtotal * DOUBLE_ORDER_DISCOUNT_RATE : 0;
}

export function calculateMemberDiscount(
    order: Order,
    amountAfterDoubleDiscount: number
): number {
    return order.hasMemberCard
        ? amountAfterDoubleDiscount * MEMBER_DISCOUNT_RATE
        : 0;
}

export function calculatePrice(order: Order): PriceBreakdown {
    const subtotal = calculateSubtotal(order);
    const doubleOrderDiscount = calculateDoubleOrderDiscount(order, subtotal);
    const afterDoubleDiscount = subtotal - doubleOrderDiscount;
    const memberDiscount = calculateMemberDiscount(order, afterDoubleDiscount);
    const total = afterDoubleDiscount - memberDiscount;

    return {
        subtotal,
        doubleOrderDiscount,
        memberDiscount,
        total: Math.round(total * 100) / 100,
    };
}