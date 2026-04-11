import { createBrowserRouter } from "react-router";
import { MainLayout } from "./layouts/MainLayout";
import { SplashScreen } from "./components/SplashScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { LoginScreen } from "./components/LoginScreen";
import { HomeScreen } from "./components/HomeScreen";
import { OrdersScreen } from "./components/OrdersScreen";
import { MessagesScreen } from "./components/MessagesScreen";
import { FavoritesScreen } from "./components/FavoritesScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { ProviderProfileScreen } from "./components/ProviderProfileScreen";
import { OrderServiceScreen } from "./components/OrderServiceScreen";
import { ChatScreen } from "./components/ChatScreen";
import { PaymentScreen } from "./components/PaymentScreen";
import { SecurityScreen } from "./components/SecurityScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { SecurityCenterScreen } from "./components/SecurityCenterScreen";
import { SafeDealScreen } from "./components/SafeDealScreen";
import { OrderTrackingScreen } from "./components/OrderTrackingScreen";
import { ProvidersMapScreen } from "./components/ProvidersMapScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/onboarding",
    element: <OnboardingScreen />,
  },
  {
    path: "/register",
    element: <RegisterScreen />,
  },
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/app",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomeScreen />,
      },
      {
        path: "orders",
        element: <OrdersScreen />,
      },
      {
        path: "messages",
        element: <MessagesScreen />,
      },
      {
        path: "favorites",
        element: <FavoritesScreen />,
      },
      {
        path: "profile",
        element: <ProfileScreen />,
      },
      {
        path: "providers-map",
        element: <ProvidersMapScreen />,
      },
    ],
  },
  {
    path: "/provider/:id",
    element: <ProviderProfileScreen />,
  },
  {
    path: "/order/:providerId",
    element: <OrderServiceScreen />,
  },
  {
    path: "/chat/:orderId",
    element: <ChatScreen />,
  },
  {
    path: "/payment/:orderId",
    element: <PaymentScreen />,
  },
  {
    path: "/security",
    element: <SecurityScreen />,
  },
  {
    path: "/settings",
    element: <SettingsScreen />,
  },
  {
    path: "/security-center",
    element: <SecurityCenterScreen />,
  },
  {
    path: "/safe-deal/:orderId",
    element: <SafeDealScreen />,
  },
  {
    path: "/order-tracking/:orderId",
    element: <OrderTrackingScreen />,
  },
]);