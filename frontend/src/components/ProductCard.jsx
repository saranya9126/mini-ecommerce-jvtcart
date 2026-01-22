
import { Link } from "react-router-dom";

const ProductCard = ({product}) => {
 
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 my-3">
      <div className="card p-3 rounded h-100">
        <img
          className="card-img-top "
          src={product.images[0].image}
          style={{ height: "200px", objectFit: "contain" }}
        />

        <div className="card-body d-flex flex-column text-center">
          <h5 className="card-title">
            <Link to={'/product/'+product._id} href="#">{product.name}</Link>
          </h5>

          <div className="ratings mt-auto">
            <div className="rating-outer">
              <div
                className="rating-inner"
                style={{ width: `${(product.ratings / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          <p className="card-text mt-2">₹{product.price}</p>

          <Link to={'/product/'+product._id} href="#" id="view_btn" className="btn btn-block">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
