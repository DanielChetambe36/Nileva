import { useSelector } from "react-redux";

/**
 * Custom hook for selecting Redux state.
 *
 * Usage:
 * const cartItems = useAppSelector(selectCartItems);
 */
const useAppSelector = useSelector;

export default useAppSelector;