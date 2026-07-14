/*
|--------------------------------------------------------------------------
| Currency Configuration
|--------------------------------------------------------------------------
*/

const DEFAULT_CURRENCY = "KES";

const DEFAULT_LOCALE = "en-KE";

/*
|--------------------------------------------------------------------------
| Round Currency
|--------------------------------------------------------------------------
*/

export const roundCurrency = (

    amount,

    decimals = 2

) =>

    Number(

        Number(amount).toFixed(decimals)

    );

/*
|--------------------------------------------------------------------------
| Format Currency
|--------------------------------------------------------------------------
*/

export const formatMoney = (

    amount,

    currency = DEFAULT_CURRENCY,

    locale = DEFAULT_LOCALE

) =>

    new Intl.NumberFormat(

        locale,

        {

            style: "currency",

            currency

        }

    ).format(amount);

/*
|--------------------------------------------------------------------------
| Calculate VAT
|--------------------------------------------------------------------------
*/

export const calculateVAT = (

    amount,

    rate = 16

) =>

    roundCurrency(

        amount *

        (rate / 100)

    );

/*
|--------------------------------------------------------------------------
| Calculate Discount
|--------------------------------------------------------------------------
*/

export const calculateDiscount = (

    amount,

    discountPercentage = 0

) =>

    roundCurrency(

        amount *

        (discountPercentage / 100)

    );

/*
|--------------------------------------------------------------------------
| Apply Discount
|--------------------------------------------------------------------------
*/

export const applyDiscount = (

    amount,

    discountPercentage = 0

) =>

    roundCurrency(

        amount -

        calculateDiscount(

            amount,

            discountPercentage

        )

    );

/*
|--------------------------------------------------------------------------
| Calculate Shipping
|--------------------------------------------------------------------------
*/

export const calculateShipping = (

    subtotal,

    shippingFee = 0

) =>

    roundCurrency(

        subtotal +

        shippingFee

    );

/*
|--------------------------------------------------------------------------
| Calculate Grand Total
|--------------------------------------------------------------------------
*/

export const calculateGrandTotal = ({

    subtotal = 0,

    shipping = 0,

    tax = 0,

    discount = 0

}) =>

    roundCurrency(

        subtotal +

        shipping +

        tax -

        discount

    );

/*
|--------------------------------------------------------------------------
| Currency Conversion
|--------------------------------------------------------------------------
*/

export const convertCurrency = (

    amount,

    exchangeRate

) =>

    roundCurrency(

        amount *

        exchangeRate

    );

/*
|--------------------------------------------------------------------------
| Calculate Profit Margin
|--------------------------------------------------------------------------
*/

export const calculateProfitMargin = (

    costPrice,

    sellingPrice

) => {

    if (

        costPrice <= 0

    ) {

        return 0;

    }

    return roundCurrency(

        (

            (sellingPrice - costPrice)

            /

            costPrice

        ) * 100

    );

};

/*
|--------------------------------------------------------------------------
| Calculate Profit
|--------------------------------------------------------------------------
*/

export const calculateProfit = (

    costPrice,

    sellingPrice

) =>

    roundCurrency(

        sellingPrice -

        costPrice

    );

/*
|--------------------------------------------------------------------------
| Calculate Markup
|--------------------------------------------------------------------------
*/

export const calculateMarkup = (

    costPrice,

    markupPercentage

) =>

    roundCurrency(

        costPrice +

        (

            costPrice *

            markupPercentage /

            100

        )

    );