"use client";
import {
  useState,
  useEffect,
  createContext,
  useContext,
  useCallback,
} from "react";

// Types
type ToastType = "success" | "error" | "warning" | "info";

interface BrandingColors {
  primary: string;
  secondary: string;
}

interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
  brandingColors?: BrandingColors; // Just need colors, not full company
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (
    message: string,
    type?: ToastType,
    duration?: number,
    brandingColors?: BrandingColors
  ) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Default branding colors fallback
const DEFAULT_BRANDING: BrandingColors = {
  primary: "#0C1E56",
  secondary: "#9FB8CF",
};

// Toast Provider Component
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback(
    (
      message: string,
      type: ToastType = "info",
      duration: number = 4000,
      brandingColors?: BrandingColors
    ) => {
      const id = Math.random().toString(36).substr(2, 9);
      const newToast: Toast = { id, message, type, duration, brandingColors };

      setToasts((prev) => [...prev, newToast]);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
}

// Toast Container Component
function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm w-full">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
}

// Individual Toast Item Component
function ToastItem({
  toast,
  onRemove,
}: {
  toast: Toast;
  onRemove: (id: string) => void;
}) {
  const [isLeaving, setIsLeaving] = useState(false);

  // Use the passed branding colors or fallback to default
  const brandingColors = toast.brandingColors || DEFAULT_BRANDING;
  const primaryColor = brandingColors.primary;
  const secondaryColor = brandingColors.secondary;

  // Create gradient background
  const gradientBackground = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`;
  const subtleGradient = `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)`;

  const getToastStyles = (type: ToastType) => {
    const typeStyles = {
      success: {
        background: gradientBackground,
        icon: (
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
      error: {
        background: "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
        icon: (
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
      warning: {
        background: `linear-gradient(135deg, ${secondaryColor} 0%, ${primaryColor} 100%)`,
        icon: (
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        ),
      },
      info: {
        background: gradientBackground,
        icon: (
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
    };

    return typeStyles[type];
  };

  const styles = getToastStyles(toast.type);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLeaving(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, toast.duration);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  return (
    <div
      className={`
        transform transition-all duration-300 ease-in-out
        ${
          isLeaving ? "translate-x-full opacity-0" : "translate-x-0 opacity-100"
        }
        rounded-lg shadow-lg p-4
        flex items-start space-x-3 animate-in slide-in-from-right-full
        text-white
      `}
      style={{ background: styles.background }}
    >
      <div className="flex-shrink-0 mt-0.5">{styles.icon}</div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{toast.message}</p>
      </div>

      <button
        onClick={handleClose}
        className="flex-shrink-0 ml-2 p-1 rounded-full hover:bg-white/20 transition-colors"
        aria-label="Close toast"
      >
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

// Hook to use toast
export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

// Enhanced hook for dynamic branding colors
export function useBrandedToast() {
  const { addToast } = useToast();

  return {
    showSuccess: (
      message: string,
      brandingColors?: BrandingColors,
      duration?: number
    ) => addToast(message, "success", duration, brandingColors),

    showError: (
      message: string,
      brandingColors?: BrandingColors,
      duration?: number
    ) => addToast(message, "error", duration, brandingColors),

    showWarning: (
      message: string,
      brandingColors?: BrandingColors,
      duration?: number
    ) => addToast(message, "warning", duration, brandingColors),

    showInfo: (
      message: string,
      brandingColors?: BrandingColors,
      duration?: number
    ) => addToast(message, "info", duration, brandingColors),
  };
}

// Simple hook for backward compatibility
export function useSimpleToast() {
  const { addToast } = useToast();

  return {
    showSuccess: (message: string, duration?: number) =>
      addToast(message, "success", duration),
    showError: (message: string, duration?: number) =>
      addToast(message, "error", duration),
    showWarning: (message: string, duration?: number) =>
      addToast(message, "warning", duration),
    showInfo: (message: string, duration?: number) =>
      addToast(message, "info", duration),
  };
}

// Example usage component
export function ToastDemo() {
  const { showSuccess, showError, showWarning, showInfo } = useBrandedToast();

  const MOCK_BRANDING_1 = {
    primary: "#07553B",
    secondary: "#CED46A",
  };

  const MOCK_BRANDING_2 = {
    primary: "#8B0000",
    secondary: "#FF6B6B",
  };

  const MOCK_BRANDING_3 = {
    primary: "#4C1D95",
    secondary: "#A78BFA",
  };

  return (
    <div className="p-8 space-y-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">
        Branded Toast Notifications
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Green Brand */}
        <div className="p-4 rounded-lg border border-gray-200 bg-white">
          <h3
            className="font-semibold mb-3"
            style={{ color: MOCK_BRANDING_1.primary }}
          >
            Green Brand
          </h3>
          <div className="space-y-2">
            <button
              onClick={() =>
                showSuccess("Assessment completed!", MOCK_BRANDING_1)
              }
              className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${MOCK_BRANDING_1.primary} 0%, ${MOCK_BRANDING_1.secondary} 100%)`,
              }}
            >
              Success Toast
            </button>
            <button
              onClick={() =>
                showInfo("New matches available", MOCK_BRANDING_1, 6000)
              }
              className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${MOCK_BRANDING_1.primary} 0%, ${MOCK_BRANDING_1.secondary} 100%)`,
              }}
            >
              Info Toast (6s)
            </button>
          </div>
        </div>

        {/* Red Brand */}
        <div className="p-4 rounded-lg border border-gray-200 bg-white">
          <h3
            className="font-semibold mb-3"
            style={{ color: MOCK_BRANDING_2.primary }}
          >
            Red Brand
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => showWarning("Profile incomplete", MOCK_BRANDING_2)}
              className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${MOCK_BRANDING_2.secondary} 0%, ${MOCK_BRANDING_2.primary} 100%)`,
              }}
            >
              Warning Toast
            </button>
            <button
              onClick={() => showError("Submission failed", MOCK_BRANDING_2)}
              className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${MOCK_BRANDING_2.primary} 0%, ${MOCK_BRANDING_2.secondary} 100%)`,
              }}
            >
              Error Toast
            </button>
          </div>
        </div>

        {/* Purple Brand */}
        <div className="p-4 rounded-lg border border-gray-200 bg-white">
          <h3
            className="font-semibold mb-3"
            style={{ color: MOCK_BRANDING_3.primary }}
          >
            Purple Brand
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => showSuccess("Data saved!", MOCK_BRANDING_3)}
              className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${MOCK_BRANDING_3.primary} 0%, ${MOCK_BRANDING_3.secondary} 100%)`,
              }}
            >
              Success Toast
            </button>
            <button
              onClick={() => showInfo("Processing...", MOCK_BRANDING_3, 3000)}
              className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${MOCK_BRANDING_3.primary} 0%, ${MOCK_BRANDING_3.secondary} 100%)`,
              }}
            >
              Quick Info (3s)
            </button>
          </div>
        </div>
      </div>

      {/* Default Toast */}
      <div className="p-4 rounded-lg border border-gray-200 bg-white max-w-md mx-auto">
        <h3 className="font-semibold mb-3 text-gray-700">Default Toast</h3>
        <button
          onClick={() => showInfo("Using default branding colors")}
          className="w-full px-3 py-2 rounded text-white text-sm transition-all hover:shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${DEFAULT_BRANDING.primary} 0%, ${DEFAULT_BRANDING.secondary} 100%)`,
          }}
        >
          Default Brand Toast
        </button>
      </div>
    </div>
  );
}
