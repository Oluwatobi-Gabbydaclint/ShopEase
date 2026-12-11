import { useState } from "react";
import { Heart } from "lucide-react";

const ProductCard = ({ product, onWishlistToggle }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlist = () => {
    setIsWishlisted((prev) => !prev);

    if (onWishlistToggle) {
      onWishlistToggle(product);
    }
  };

  return (
    <div className="card bg-[#FFFFFF] w-96 shadow-xl">


      <div className="card-body bg-[#EEF2FF] relative flex h-40 items-center justify-center overflow-hidden rounded-xl p-4 w-full min-w-0   shadow-lg">

        <figure>
        <img
          src={product.product_image}
          alt={product.product_name}
        />
        </figure>
      </div>

      {/* Product Details */}
      <div className="bg-white flex items-start justify-between gap-2 px-1 py-3">

        <div>
          <p className="text-base font-bold text-gray-900">
            ${Number(product.product_price).toFixed(2)}
          </p>

          <h3 className="mt-1 text-sm text-lime-950">
            {product.product_name}
          </h3>
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          className="mt-1 transition-transform hover:scale-110"
        >
          <Heart
            size={19}
            className={
              isWishlisted
                ? "fill-purple-600 text-purple-600"
                : "text-gray-500"
            }
          />
        </button>

      </div>

    </div>
  );
};

export default ProductCard;

//rounded-xl bg-[#f1efff]


/*


<div className="card bg-base-100 w-96 shadow-xl">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      Shoes!
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>If a dog chews shoes whose shoes does he choose?</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">Fashion</div>
      <div className="badge badge-outline">Products</div>
    </div>
  </div>
</div>


*/