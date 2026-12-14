import FetchData from "./fetchData"
import { useLocation } from "react-router-dom";
import AddToCartButton from './AddToCartButton';
import { formatPrice, priceInCents } from './cartUtils';

export default function Details(){

    const productsData=FetchData();//Fetching data from the fakeapi
    const location= useLocation();
    const id=location.state;//getting the id which the user selects from the list of items for checking its details
    let clickedProduct=null;

    (productsData.products)?clickedProduct=productsData.products[id-1]:clickedProduct=null;//getting the data of the selected product from the fetched items
    return(
        <div className="detail-container">

            <div className="detail-content-container">
                <div className="detail-image-container">
                    {
                        (clickedProduct)&&(
                            <img src={clickedProduct.image} alt={clickedProduct.name} />
                        )
                    }
                </div>
                <div className="detail-info-container">
                    {
                        (clickedProduct)&&(
                            <div className='info-container' key={clickedProduct.id}>
                                <h2 className="item-name">{clickedProduct.name}</h2>
                                <p className='price'>{formatPrice(priceInCents(clickedProduct.price))}</p>
                                <p className="details">{clickedProduct.description}</p>
                                <p className="rating">⭐ {clickedProduct.rating.rate} ({clickedProduct.rating.count} reviews)</p>
                                <AddToCartButton product={clickedProduct} />
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}