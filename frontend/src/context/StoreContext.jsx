import { useState, useEffect, createContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const url = "http://localhost:4000";

    const [food_list, setFoodList] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [orders, setOrders] = useState([]);
    const [token, setToken] = useState("");

   

    const addToCart = async (itemId) => {

        if (!cartItems[itemId]) {
            setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
        } else {
            setCartItems((prev) => ({
                ...prev,
                [itemId]: prev[itemId] + 1,
            }));
        }

        if (token) {
            await axios.post(
                url + "/api/cart/add",
                { itemId },
                {
                    headers: { token },
                }
            );
        }
    };

   

 const removeFromCart = async (itemId) => {

    try {

        // Update cart immediately
        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] - 1,
        }));

        if (token) {

            const response = await axios.post(
                url + "/api/cart/remove",
                { itemId },
                {
                    headers: { token },
                }
            );

            if (response.data.success) {
                toast.success("Item removed successfully!");
            } else {
                toast.error(response.data.message);
            }

        } else {
            toast.success("Item removed successfully!");
        }

    } catch (error) {

        console.log(error);
        toast.error("Failed to remove item.");

    }
};
   
    const getTotalCartAmount = () => {

        let totalAmount = 0;

        for (const item in cartItems) {

            const itemInfo = food_list.find(
                (food) => food._id === item
            );

            if (itemInfo) {
                totalAmount += itemInfo.price * cartItems[item];
            }
        }

        return totalAmount;
    };



    const getCartItemsList = () => {

        const items = [];

        for (const itemId in cartItems) {

            if (cartItems[itemId] > 0) {

                const itemInfo = food_list.find(
                    (food) => food._id === itemId
                );

                if (itemInfo) {

                    items.push({
                        ...itemInfo,
                        quantity: cartItems[itemId],
                    });

                }
            }
        }

        return items;
    };

    const fetchFoodList = async () => {

        try {

            const response = await axios.get(
                url + "/api/food/list"
            );

            if (response.data.success) {
                setFoodList(response.data.data);
            }

        } catch (error) {
            console.log(error);
        }
    };

   
    const loadCartData = async (userToken) => {

        try {

            const response = await axios.post(
                url + "/api/cart/get",
                {},
                {
                    headers: {
                        token: userToken,
                    },
                }
            );

            if (response.data.success) {
                setCartItems(response.data.cartData);
            }

        } catch (error) {
            console.log(error);
        }
    };

   

    const fetchUserOrders = async (userToken = token) => {

        if (!userToken) return;

        try {

            const response = await axios.post(
                url + "/api/order/userorders",
                {},
                {
                    headers: {
                        token: userToken,
                    },
                }
            );

            console.log("Orders Response:", response.data);

            if (response.data.success) {
                setOrders(response.data.data);
            }

        } catch (error) {
            console.log(error);
        }
    };

   

    useEffect(() => {

        const loadData = async () => {

            await fetchFoodList();

            const savedToken = localStorage.getItem("token");

            if (savedToken) {

                setToken(savedToken);

                await loadCartData(savedToken);

                await fetchUserOrders(savedToken);

            }

        };

        loadData();

    }, []);


   
const cancelOrder = async (orderId) => {

    try {

        const response = await axios.post(
            url + "/api/order/cancel",
            { orderId },
            {
                headers: {
                    token
                }
            }
        );

        if (response.data.success) {

            
            await fetchUserOrders();

          
            toast.success("Order cancelled successfully!");

        } else {

            toast.error(response.data.message);

        }

    } catch (error) {

        console.log(error);

        toast.error("Something went wrong. Please try again.");

    }
};

   
    const contextValue = {

        food_list,

        cartItems,
        setCartItems,

        addToCart,
        removeFromCart,

        getTotalCartAmount,
        getCartItemsList,

        url,

        token,
        setToken,

        orders,
        fetchUserOrders,
        cancelOrder

    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;