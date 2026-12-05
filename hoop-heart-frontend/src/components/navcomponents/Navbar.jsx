export const Orders = () => {
  const { user } = useContext(Auth);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = String(user?.id || user?.email || user?.username || "");

  const email = String(user?.email || "")
    .trim()
    .toLowerCase();

  const formatINR = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/orders");

        const allOrders = Array.isArray(response.data) ? response.data : [];

        // Show orders belonging to the logged-in customer.
        const myOrders = allOrders.filter((order) => {
          const savedUserId = String(order.userId || "");

          const savedEmail = String(order.customerEmail || order.email || "")
            .trim()
            .toLowerCase();

          return (
            (userId && savedUserId && savedUserId === userId) ||
            (email && savedEmail && savedEmail === email)
          );
        });

        myOrders.sort((a, b) => {
          const dateA = new Date(a.createdAt || a.date || 0).getTime();

          const dateB = new Date(b.createdAt || b.date || 0).getTime();

          return dateB - dateA;
        });

        if (active) {
          setOrders(myOrders);
        }
      } catch (err) {
        console.error("Unable to load orders:", err);

        if (active) {
          setError(
            "Unable to load your orders. Check JSON Server and db.json.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      active = false;
    };
  }, [userId, email]);

  const getItems = (order) => {
    if (Array.isArray(order.items)) return order.items;
    if (Array.isArray(order.products)) return order.products;
    return [];
  };

  const getTotal = (order) =>
    Number(order.total ?? order.amount ?? order.totalAmount ?? 0);

  const getItemName = (item) =>
    item.name || item.c_name || item.productName || "Abhira & Aura Product";

  const getItemPrice = (item) =>
    Number(item.unitPrice ?? item.c_price ?? item.price ?? 0);

  const getQuantity = (item) =>
    Math.max(1, Number(item.quantity ?? item.qty ?? 1));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold mb-6"
        >
          <FaArrowLeft />
          Back
        </button>

        <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Order Details
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View your orders, products and payment details.
          </p>

          {loading && (
            <div className="py-16 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                Loading your orders...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
              <p>{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-white font-semibold"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && orders.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📦</div>

              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                No orders found
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Your orders will appear here after they are saved.
              </p>

              <button
                type="button"
                onClick={() => navigate("/designs")}
                className="mt-5 rounded-lg bg-blue-600 hover:bg-blue-700 px-5 py-3 text-white font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          )}

          {!loading && !error && orders.length > 0 && (
            <div className="mt-6 space-y-6">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                {orders.length} order
                {orders.length !== 1 ? "s" : ""} found
              </p>

              {orders.map((order, index) => {
                const items = getItems(order);

                const orderReference =
                  order.orderId || order.id || `Order ${index + 1}`;

                const paymentMethod = order.paymentMethod || "Not specified";

                const paymentStatus = order.paymentStatus || "Pending";

                const orderStatus =
                  order.orderStatus || order.status || "Placed";

                return (
                  <article
                    key={order.id ?? order.orderId ?? index}
                    className="overflow-hidden rounded-xl border border-gray-200 dark:border-[#33476b]"
                  >
                    <div className="flex flex-col gap-4 bg-blue-50 dark:bg-[#1d2b43] p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Order reference
                        </p>

                        <p className="mt-1 font-bold text-gray-900 dark:text-white break-all">
                          {orderReference}
                        </p>

                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                          {formatDate(order.createdAt || order.date)}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Total amount
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-blue-700 dark:text-blue-400">
                          {formatINR(getTotal(order))}
                        </p>

                        <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                          {orderStatus}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                        Ordered Products
                      </h3>

                      {items.length === 0 ? (
                        <p className="text-sm text-gray-500">
                          Product details are not available for this order.
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {items.map((item, itemIndex) => {
                            const image =
                              item.image || item.c_img || item.imageUrl || "";

                            const quantity = getQuantity(item);

                            return (
                              <div
                                key={item.id ?? item.productId ?? itemIndex}
                                className="flex gap-4 border-b border-gray-100 dark:border-[#33476b] pb-4 last:border-0 last:pb-0"
                              >
                                {image ? (
                                  <img
                                    src={image}
                                    alt={getItemName(item)}
                                    className="h-20 w-20 rounded-lg object-cover border border-gray-200 dark:border-[#33476b]"
                                  />
                                ) : (
                                  <div className="h-20 w-20 rounded-lg bg-gray-100 dark:bg-[#111827] flex items-center justify-center text-2xl">
                                    📦
                                  </div>
                                )}

                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-gray-900 dark:text-white">
                                    {getItemName(item)}
                                  </p>

                                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Quantity: {quantity}
                                  </p>

                                  <p className="mt-2 font-bold text-gray-900 dark:text-white">
                                    {formatINR(getItemPrice(item) * quantity)}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="mt-5 grid gap-4 border-t border-gray-200 dark:border-[#33476b] pt-5 sm:grid-cols-2">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Payment method
                          </p>

                          <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                            {paymentMethod}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Payment status
                          </p>

                          <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                            {paymentStatus}
                          </p>
                        </div>
                      </div>

                      {order.address && (
                        <div className="mt-5 rounded-lg bg-gray-50 dark:bg-[#111827] p-4">
                          <p className="font-semibold text-gray-900 dark:text-white">
                            Delivery Address
                          </p>

                          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                            {typeof order.address === "string"
                              ? order.address
                              : [
                                  order.address.name,
                                  order.address.fullAddress ||
                                    order.address.address,
                                  order.address.pincode,
                                  order.address.phone,
                                ]
                                  .filter(Boolean)
                                  .join(", ")}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
