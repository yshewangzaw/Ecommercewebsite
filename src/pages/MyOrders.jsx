import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
export default function MyOrders() {
  const { orders } = useContext(OrderContext);
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">No orders found</p>
      ) : (
        <div>
          {orders.map((order) => (
            <div
              key={order.id}
              className="
              border
              rounded-lg
              p-5
              mb-5
              shadow
            "
            >
              {/* Order Information */}

              <h2 className="text-xl font-bold">Order #{order.id}</h2>

              <p className="text-gray-600">Date: {order.date}</p>

              <p>
                Status:{" "}
                <span className="text-yellow-600 font-semibold">
                  {order.status}
                </span>
              </p>

              {/* Customer Information */}

              <div className="mt-5">
                <h3 className="font-bold text-lg">Customer Information</h3>

                <p>Name: {order.customer.name}</p>

                <p>Phone: {order.customer.phone}</p>

                <p>Address: {order.customer.address}</p>
              </div>

              {/* Products */}

              <div className="mt-5">
                <h3 className="font-bold text-lg mb-2">Products</h3>

                {order.products.map((product) => (
                  <div
                    key={product.id}
                    className="
                    flex
                    justify-between
                    border-b
                    py-2
                  "
                  >
                    <p>
                      {product.name} x {product.quantity}
                    </p>

                    <p>{product.price * product.quantity} Birr</p>
                  </div>
                ))}
              </div>

              {/* Total */}

              <div className="mt-5">
                <h2 className="text-xl font-bold">Total: {order.total} Birr</h2>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
