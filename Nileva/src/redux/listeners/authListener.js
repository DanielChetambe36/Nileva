/**
 * Using Redux Toolkit's listener middleware, you can automatically react to important events. For example:

When loginUser.fulfilled is dispatched:
Load the user's cart.
Load the wishlist.
Load notifications.
Load managed stores.
When logoutUser.fulfilled is dispatched:
Clear the cart.
Clear the wishlist.
Clear checkout.
Clear notifications.
Remove tokens from local storage.

This keeps your reducers focused on state updates while placing application-wide side effects in a dedicated layer. As TradePulse grows into a large multi-service platform, listener middleware will help keep the architecture clean and maintainable.
 */