import { useState } from "react";
import { Link } from "react-router";
import { Calendar, Clock, CheckCircle2, XCircle, Loader } from "lucide-react";
import { orders } from "../data/mockData";
import { useAppContext } from "../../context/AppContext";

export function OrdersScreen() {
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");

  const activeOrders = orders.filter((order) =>
    ["pending", "confirmed", "in-progress"].includes(order.status)
  );
  const completedOrders = orders.filter((order) =>
    ["completed", "cancelled"].includes(order.status)
  );

  const displayedOrders = activeTab === "active" ? activeOrders : completedOrders;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "in-progress":
        return "bg-purple-100 text-purple-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return t("Ожидание");
      case "confirmed":
        return t("Подтверждён");
      case "in-progress":
        return t("В работе");
      case "completed":
        return t("Завершён");
      case "cancelled":
        return t("Отменён");
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Loader className="w-4 h-4" />;
      case "confirmed":
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "cancelled":
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{t("Мои заказы")}</h1>

        {/* Tabs */}
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("active")}
            className={`flex-1 pb-3 font-semibold transition-colors ${
              activeTab === "active"
                ? "text-blue-700 border-b-2 border-blue-700"
                : "text-gray-500"
            }`}
          >
            {t("Активные")} ({activeOrders.length})
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex-1 pb-3 font-semibold transition-colors ${
              activeTab === "completed"
                ? "text-blue-700 border-b-2 border-blue-700"
                : "text-gray-500"
            }`}
          >
            {t("История")} ({completedOrders.length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6 py-6 space-y-4">
        {displayedOrders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {activeTab === "active" ? t("Нет активных заказов") : t("История заказов пуста")}
            </p>
          </div>
        ) : (
          displayedOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-sm p-4"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={order.providerPhoto}
                  alt={order.providerName}
                  className="w-16 h-16 rounded-xl object-cover"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {order.providerName}
                      </h3>
                      <p className="text-sm text-gray-600">{t(order.service)}</p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(order.date).toLocaleDateString("ru-RU")}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{order.time}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-900">{order.price}</span>

                {order.status === "confirmed" && (
                  <div className="flex gap-2">
                    <Link
                      to={`/order-tracking/${order.id}`}
                      className="text-sm text-blue-700 font-semibold"
                    >
                      {t("Отследить")}
                    </Link>
                    <Link
                      to={`/chat/${order.id}`}
                      className="text-sm text-blue-700 font-semibold"
                    >
                      {t("Написать")}
                    </Link>
                  </div>
                )}

                {order.status === "in-progress" && (
                  <Link
                    to={`/order-tracking/${order.id}`}
                    className="text-sm text-blue-700 font-semibold"
                  >
                    {t("Отследить")}
                  </Link>
                )}

                {order.status === "completed" && (
                  <button className="text-sm text-blue-700 font-semibold">
                    {t("Оставить отзыв")}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
