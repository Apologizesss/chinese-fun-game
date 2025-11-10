// ErrorBoundary.tsx
// Error Boundary Component - Catches and handles React errors gracefully
// ป้องกันหน้าจอขาวเมื่อเกิด error

import React, { Component, ErrorInfo, ReactNode } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Home, RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallbackUI?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console for debugging
    console.error("ErrorBoundary caught an error:", error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });

    // You can also log the error to an error reporting service here
    // Example: logErrorToService(error, errorInfo);
  }

  private handleReload = () => {
    // Clear error state and reload
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.reload();
  };

  private handleGoHome = () => {
    // Clear error and go to home
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallbackUI) {
        return this.props.fallbackUI;
      }

      // Default error UI
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 text-center"
          >
            {/* Error Icon */}
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: 3,
              }}
              className="inline-flex items-center justify-center w-24 h-24 bg-red-100 rounded-full mb-6"
            >
              <AlertCircle className="w-12 h-12 text-red-600" />
            </motion.div>

            {/* Title */}
            <h1 className="font-display text-4xl font-bold text-gray-800 mb-3">
              Oops! Something went wrong
            </h1>
            <h2 className="font-thai text-2xl text-gray-600 mb-6">
              เกิดข้อผิดพลาดบางอย่าง
            </h2>

            {/* Error Message */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-6 text-left">
              <p className="font-mono text-sm text-red-800 mb-2">
                <strong>Error:</strong>{" "}
                {this.state.error?.message || "Unknown error"}
              </p>
              {process.env.NODE_ENV === "development" &&
                this.state.errorInfo && (
                  <details className="mt-4">
                    <summary className="cursor-pointer text-red-700 font-semibold mb-2">
                      Technical Details (Development Only)
                    </summary>
                    <pre className="text-xs text-red-700 overflow-auto max-h-40 p-2 bg-red-100 rounded">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                )}
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-8">
              Don't worry! This happens sometimes. You can try reloading the
              page or return to the home screen.
              <br />
              <span className="font-thai">
                ไม่ต้องกังวล! ลองรีโหลดหน้าเว็บหรือกลับไปหน้าแรกดูนะครับ
              </span>
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={this.handleReload}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <RotateCcw className="w-5 h-5" />
                <span className="font-thai">รีโหลดหน้านี้</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={this.handleGoHome}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <Home className="w-5 h-5" />
                <span className="font-thai">กลับหน้าแรก</span>
              </motion.button>
            </div>

            {/* Support Text */}
            <p className="text-sm text-gray-500 mt-8">
              If this problem persists, please contact support
              <br />
              <span className="font-thai">
                หากปัญหายังคงเกิดขึ้น กรุณาติดต่อฝ่ายสนับสนุน
              </span>
            </p>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
