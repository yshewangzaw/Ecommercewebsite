import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

export default function MyOrders() {
  const { orders } = useContext(OrderContext);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-yellow-600 mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="bg-white shadow rounded-xl p-10 text-center">
          <div className="text-6xl mb-4">📦</div>

          <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>

          <p className="text-gray-600">You haven't placed any orders.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
              {/* Header */}

              <div className="flex flex-col md:flex-row md:justify-between gap-4 border-b pb-4">
                <div>
                  <h2 className="text-2xl font-bold">Order #{order.id}</h2>

                  <p className="text-gray-500">{order.date}</p>
                </div>

                <span
                  className="
                  bg-yellow-100
                  text-yellow-700
                  font-semibold
                  px-4
                  py-2
                  rounded-full
                  h-fit
                  "
                >
                  {order.status}
                </span>
              </div>

              {/* Customer */}

              <div className="mt-6">
                <h3 className="font-bold text-lg mb-2">Customer Information</h3>

                <p>
                  <strong>Name:</strong> {order.customer.name}
                </p>
                <p>
                  <strong>Phone:</strong> {order.customer.phone}
                </p>
                <p>
                  <strong>Address:</strong> {order.customer.address}
                </p>
              </div>

              {/* Products */}

              <div className="mt-8">
                <h3 className="font-bold text-lg mb-4">Ordered Products</h3>

                <div className="space-y-4">
                  {order.products.map((product) => (
                    <div
                      key={product.id}
                      className="
                      flex
                      flex-col
                      sm:flex-row
                      justify-between
                      items-center
                      border
                      rounded-lg
                      p-4
                      gap-4
                      "
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />

                        <div>
                          <h4 className="font-bold">{product.name}</h4>

                          <p className="text-gray-500">
                            Quantity: {product.quantity}
                          </p>
                        </div>
                      </div>

                      <p className="font-bold text-yellow-600">
                        {product.price * product.quantity} Birr
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}

              <div className="border-t mt-8 pt-5 flex justify-between items-center">
                <h2 className="text-2xl font-bold">Total</h2>

                <h2 className="text-2xl font-bold text-yellow-600">
                  {order.total} Birr
                </h2>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
