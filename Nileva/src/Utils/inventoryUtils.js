import { STOCK_LEVEL } from "./constants";

/*
|--------------------------------------------------------------------------
| Stock Status
|--------------------------------------------------------------------------
*/

/**
 * Determine stock level based on quantity.
 */
export const getStockLevel = (
    quantity,
    lowStockThreshold = 10,
    criticalStockThreshold = 5
) => {

    const stock = Number(quantity || 0);

    if (stock <= 0) {
        return STOCK_LEVEL.OUT;
    }

    if (stock <= criticalStockThreshold) {
        return STOCK_LEVEL.CRITICAL;
    }

    if (stock <= lowStockThreshold) {
        return STOCK_LEVEL.LOW;
    }

    return STOCK_LEVEL.NORMAL;
};

/*
|--------------------------------------------------------------------------
| Stock Checks
|--------------------------------------------------------------------------
*/

export const isOutOfStock = (quantity) =>
    Number(quantity || 0) <= 0;

export const isLowStock = (
    quantity,
    threshold = 10
) =>
    Number(quantity || 0) <= threshold;

export const isCriticalStock = (
    quantity,
    threshold = 5
) =>
    Number(quantity || 0) <= threshold;

/*
|--------------------------------------------------------------------------
| Inventory Value
|--------------------------------------------------------------------------
*/

/**
 * Total inventory value using cost price.
 */
export const calculateInventoryValue = (
    items = []
) => {

    return items.reduce(

        (total, item) =>

            total +

            (Number(item.costPrice || 0) *

             Number(item.quantity || 0)),

        0

    );

};

/*
|--------------------------------------------------------------------------
| Retail Value
|--------------------------------------------------------------------------
*/

/**
 * Potential sales value using selling price.
 */
export const calculateRetailValue = (
    items = []
) => {

    return items.reduce(

        (total, item) =>

            total +

            (Number(item.sellingPrice || 0) *

             Number(item.quantity || 0)),

        0

    );

};

/*
|--------------------------------------------------------------------------
| Profit Potential
|--------------------------------------------------------------------------
*/

export const calculatePotentialProfit = (
    items = []
) => {

    return calculateRetailValue(items) -

           calculateInventoryValue(items);

};

/*
|--------------------------------------------------------------------------
| Reorder
|--------------------------------------------------------------------------
*/

export const needsReorder = (
    quantity,
    reorderLevel
) => {

    return Number(quantity || 0) <=
           Number(reorderLevel || 0);

};

/*
|--------------------------------------------------------------------------
| Expiry
|--------------------------------------------------------------------------
*/

export const isExpired = (
    expiryDate
) => {

    if (!expiryDate) {

        return false;

    }

    return new Date(expiryDate) <
           new Date();

};

export const expiresWithinDays = (
    expiryDate,
    days = 30
) => {

    if (!expiryDate) {

        return false;

    }

    const today = new Date();

    const expiry = new Date(expiryDate);

    const difference =
        expiry - today;

    return difference <=
        days * 24 * 60 * 60 * 1000;

};

/*
|--------------------------------------------------------------------------
| Inventory Summary
|--------------------------------------------------------------------------
*/

export const buildInventorySummary = (
    items = []
) => {

    const totalProducts =
        items.length;

    const totalUnits =
        items.reduce(

            (sum, item) =>

                sum +

                Number(item.quantity || 0),

            0

        );

    const lowStockProducts =
        items.filter(

            item =>

                isLowStock(item.quantity)

        ).length;

    const outOfStockProducts =
        items.filter(

            item =>

                isOutOfStock(item.quantity)

        ).length;

    return {

        totalProducts,

        totalUnits,

        lowStockProducts,

        outOfStockProducts,

        inventoryValue:
            calculateInventoryValue(items),

        retailValue:
            calculateRetailValue(items),

        potentialProfit:
            calculatePotentialProfit(items)

    };

};

/*
|--------------------------------------------------------------------------
| Inventory Filters
|--------------------------------------------------------------------------
*/

export const filterLowStock = (
    items = [],
    threshold = 10
) => {

    return items.filter(

        item =>

            isLowStock(

                item.quantity,

                threshold

            )

    );

};

export const filterExpired = (
    items = []
) => {

    return items.filter(

        item =>

            isExpired(

                item.expiryDate

            )

    );

};

export const filterReorderItems = (
    items = []
) => {

    return items.filter(

        item =>

            needsReorder(

                item.quantity,

                item.reorderLevel

            )

    );

};