import { useState } from "react";
import Card from "./Card";
function Product()
{
    let stateArray=useState([
        {name:"Laptop",price:55000},
        {name:"SmartPhone",price:50000},
        {name:"EarPhone",price:5000},
        {name:"Watch",price:15000},
        
    ]);
    let products=stateArray[0];
    return(
        <div>
            {products.map((product) => (
                <Card key={product.name} product={product} />
            ))}
        </div>
           )
           
}
export default Product;