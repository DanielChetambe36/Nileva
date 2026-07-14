/*
|--------------------------------------------------------------------------
| Cart Item Total
|--------------------------------------------------------------------------
*/

/**
 * Calculate total price for a single cart item.
 */
export const calculateItemTotal = (item) => {
    const price = Number(item.price || 0);
    const quantity = Number(item.quantity || 0);

    return price * quantity;
};

/*
|--------------------------------------------------------------------------
| Cart Subtotal
|--------------------------------------------------------------------------
*/

/**
 * Calculate subtotal for all cart items.
 */
export const calculateSubtotal = (items = []) => {
    return items.reduce(
        (total, item) => total + calculateItemTotal(item),
        0
    );
};

/*
|--------------------------------------------------------------------------
| Total Quantity
|--------------------------------------------------------------------------
*/

/**
 * Total quantity across all items.
 */
export const calculateTotalQuantity = (items = []) => {
    return items.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );
};

/*
|--------------------------------------------------------------------------
| Unique Products
|--------------------------------------------------------------------------
*/

/**
 * Number of unique products.
 */
export const calculateUniqueProducts = (items = []) => {
    return items.length;
};

/*
|--------------------------------------------------------------------------
| Cart Tax
|--------------------------------------------------------------------------
*/

export const calculateTax = (
    subtotal,
    taxRate = 16
) => {
    return subtotal * (taxRate / 100);
};

/*
|--------------------------------------------------------------------------
| Shipping
|--------------------------------------------------------------------------
*/

export const calculateShippingFee = (
    items = [],
    defaultFee = 0
) => {
    if (items.length === 0) {
        return 0;
    }

    return defaultFee;
};

/*
|--------------------------------------------------------------------------
| Discount
|--------------------------------------------------------------------------
*/

export const calculateDiscount = (
    subtotal,
    discountPercent = 0
) => {
    return subtotal * (discountPercent / 100);
};

/*
|--------------------------------------------------------------------------
| Grand Total
|--------------------------------------------------------------------------
*/

export const calculateGrandTotal = ({
    subtotal = 0,
    shipping = 0,
    tax = 0,
    discount = 0
}) => {
    return (
        subtotal +
        shipping +
        tax -
        discount
    );
};

/*
|--------------------------------------------------------------------------
| Group Cart By Retailer
|--------------------------------------------------------------------------
*/

export const groupCartByRetailer = (
    items = []
) => {

    return items.reduce((groups, item) => {

        const retailerId = item.retailerId;

        if (!groups[retailerId]) {

            groups[retailerId] = [];

        }

        groups[retailerId].push(item);

        return groups;

    }, {});

};

/*
|--------------------------------------------------------------------------
| Check Stock
|--------------------------------------------------------------------------
*/

export const hasOutOfStockItems = (
    items = []
) => {

    return items.some(
        item =>
            item.quantity >
            item.availableStock
    );

};

/*
|--------------------------------------------------------------------------
| Checkout Ready
|--------------------------------------------------------------------------
*/

export const canCheckout = (
    items = []
) => {

    if (items.length === 0) {

        return false;

    }

    return !hasOutOfStockItems(items);

};

/*
|--------------------------------------------------------------------------
| Cart Summary
|--------------------------------------------------------------------------
*/

export const buildCartSummary = (
    items = [],
    {
        taxRate = 16,
        shippingFee = 0,
        discountPercent = 0
    } = {}
) => {

    const subtotal =
        calculateSubtotal(items);

    const tax =
        calculateTax(
            subtotal,
            taxRate
        );

    const discount =
        calculateDiscount(
            subtotal,
            discountPercent
        );

    const shipping =
        calculateShippingFee(
            items,
            shippingFee
        );

    const total =
        calculateGrandTotal({

            subtotal,

            shipping,

            tax,

            discount

        });

    return {

        items,

        subtotal,

        tax,

        shipping,

        discount,

        total,

        totalQuantity:
            calculateTotalQuantity(items),

        uniqueProducts:
            calculateUniqueProducts(items),

        checkoutReady:
            canCheckout(items)

    };

};