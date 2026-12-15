import { useContext } from "react";
import { DataContext } from "../Store";
import { Link } from "react-router-dom";

function orderSummry() {
  const { currentCartItem,grandTotal } = useContext(DataContext);
  console.log(currentCartItem);
 
  let deliveryCharge = 40;
  let discount = 0;
  if ( grandTotal <= 500){
      deliveryCharge = 40;
      discount = 0;
  }else if(grandTotal => 500 && grandTotal <= 1000){
      deliveryCharge = 0;
      discount = grandTotal/100*5
  }else if( grandTotal > 1000){
    deliveryCharge = 0;
    discount = grandTotal/100*10
  }

  const total = grandTotal + deliveryCharge - discount;


  return <div className="max-w-5xl mx-auto p-5">
      <h2 className="text-2xl font-bold mb-6 text-yellow-400">Order Summary</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Side - Products */}
        <div className="md:col-span-2 bg-white rounded-xl shadow p-5 border border-black">
          <h3 className="text-lg font-semibold mb-4 text-black">
            Your Products ({currentCartItem.length})
          </h3>

          <div className="space-y-4">
            {currentCartItem.map((item, index) => (
              <div
                key={`${item.id}-${item.size || index}`}
                className="flex items-center gap-4 border-b pb-4"
              >
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-20 h-20 object-contain rounded-lg bg-gray-100"
                />

                <div className="flex-1">
                  <h4 className="font-semibold text-black">{item.title}</h4>

                  <p className="text-sm  text-black">
                    Quantity: {item.quantity}
                  </p>

                  {item.size && (
                    <p className="text-sm  text-black">Size: {item.size}</p>
                  )}
                </div>

                <p className="font-semibold text-black">₹{item.price * item.quantity}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Bill Details */}
        <div className="bg-white rounded-xl shadow p-5 ">
          <h3 className="text-lg font-semibold mb-5 text-black">Bill Details</h3>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-black">
              <span>Subtotal</span>
              <span>₹{grandTotal}</span>
            </div>

            <div className="flex justify-between text-black">
              <span>Delivery Charge</span>
              <span>₹{deliveryCharge}</span>
            </div>

            
            <div className="flex justify-between text-black">
              <span>Discount Apply</span>
              <span>₹{discount}</span>
            </div>

            <hr />

            <div className="flex justify-between text-lg font-bold text-black">
              <span>Total Amount</span>
              <span>₹{Math.ceil(total)}</span>
            </div>
          </div>

          <Link to="/addresspage"
           className=" block mt-1 text-black hover:bg-yellow-500 font-semibold p-3 rounded-lg transition">
            Place Order
          </Link>
        </div>
      </div>
    </div>
  
}

export default orderSummry;
