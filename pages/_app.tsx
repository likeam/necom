import type { AppProps } from "next/app";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Notification from "@/components/ui/Notification";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useApp } from "@/context/AppContext";
import "@/styles/globals.css";

function AppContent({ children }: { children: React.ReactNode }) {
  const { isLoading, notification, hideNotification } = useApp();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1">
        {isLoading && (
          <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50">
            <LoadingSpinner size="lg" />
          </div>
        )}
        {children}
      </main>
      <Footer />

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={hideNotification}
        />
      )}
    </div>
  );
}

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AppProvider>
      <AuthProvider>
        <CartProvider>
          <AppContent>
            <Component {...pageProps} />
          </AppContent>
        </CartProvider>
      </AuthProvider>
    </AppProvider>
  );
}

export default MyApp;
