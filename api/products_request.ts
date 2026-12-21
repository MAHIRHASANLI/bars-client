import { getFetchData, getFetchDataById } from "./base_request";

//! PRODUCTS REQUEST
export const getDataProducts = () => {
    return getFetchData("product");
};


//! PRODUCTS BY ID REQUEST
export const getDataProductById = ({id}:{id:string}) => {
    return getFetchDataById(`product/${id}`);
};

