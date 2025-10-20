import React, { createContext, useContext, useReducer, ReactNode } from "react";

interface AppState {
  isLoading: boolean;
  notification: {
    message: string;
    type: "success" | "error" | "warning" | "info";
  } | null;
}

interface AppContextType extends AppState {
  showNotification: (
    message: string,
    type: "success" | "error" | "warning" | "info"
  ) => void;
  hideNotification: () => void;
  setLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

type AppAction =
  | { type: "SET_LOADING"; loading: boolean }
  | {
      type: "SHOW_NOTIFICATION";
      message: string;
      type: "success" | "error" | "warning" | "info";
    }
  | { type: "HIDE_NOTIFICATION" };

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.loading };
    case "SHOW_NOTIFICATION":
      return {
        ...state,
        notification: { message: action.message, type: action.type },
      };
    case "HIDE_NOTIFICATION":
      return { ...state, notification: null };
    default:
      return state;
  }
};

const initialState: AppState = {
  isLoading: false,
  notification: null,
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const showNotification = (
    message: string,
    type: "success" | "error" | "warning" | "info"
  ) => {
    dispatch({ type: "SHOW_NOTIFICATION", message, type });
    setTimeout(() => {
      hideNotification();
    }, 5000);
  };

  const hideNotification = () => {
    dispatch({ type: "HIDE_NOTIFICATION" });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: "SET_LOADING", loading });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        showNotification,
        hideNotification,
        setLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
