import {
  FaBuilding,
  FaSearch,
  FaHome,
  FaPlus,
  FaExclamationTriangle,
} from "react-icons/fa";

const CompanyNotFoundState = ({
  type = "page",
  companyId = null,
  onAction = null,
  customMessage = null,
}) => {
  // Different configurations based on where this component is used
  const getConfig = () => {
    switch (type) {
      case "page":
        return {
          icon: FaBuilding,
          title: "Company Not Found",
          description:
            customMessage ||
            `The company you're looking for doesn't exist or you don't have permission to access it.`,
          primaryAction: {
            label: "Back to Companies",
            path: "/companies",
          },
          secondaryAction: {
            label: "Go to Dashboard",
            path: "/dashboard",
          },
        };

      case "search":
        return {
          icon: FaSearch,
          title: "No Companies Found",
          description:
            customMessage ||
            "No companies match your search criteria. Try adjusting your filters or search terms.",
          primaryAction: {
            label: "Clear Filters",
            action: "clearFilters",
          },
          secondaryAction: {
            label: "Create New Company",
            path: "/companies/new",
          },
        };

      case "access":
        return {
          icon: FaExclamationTriangle,
          title: "Access Denied",
          description:
            customMessage ||
            "You do not have permission to access this company. Please contact your administrator.",
          primaryAction: {
            label: "Request Access",
            action: "requestAccess",
          },
          secondaryAction: {
            label: "Back to Dashboard",
            path: "/dashboard",
          },
        };

      case "deleted":
        return {
          icon: FaBuilding,
          title: "Company Deleted",
          description:
            customMessage ||
            "This company has been permanently deleted and is no longer accessible.",
          primaryAction: {
            label: "View All Companies",
            path: "/companies",
          },
          secondaryAction: {
            label: "Create New Company",
            path: "/companies/new",
          },
        };

      default:
        return {
          icon: FaBuilding,
          title: "Company Not Found",
          description:
            customMessage || "The company you're looking for doesn't exist.",
          primaryAction: {
            label: "Go to Dashboard",
            path: "/dashboard",
          },
        };
    }
  };

  const config = getConfig();
  const IconComponent = config.icon;

  const handleAction = (action) => {
    if (action.path) {
      window.location.href = action.path;
    } else if (action.action && onAction) {
      onAction(action.action);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full text-center">
        {/* Icon */}
        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-blue-100 mb-6">
          <IconComponent className="h-12 w-12 text-blue-600" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {config.title}
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-2">{config.description}</p>

        {/* Company ID (if available) */}
        {companyId && (
          <p className="text-sm text-gray-500 mb-6">
            Company ID:{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">{companyId}</code>
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          {config.primaryAction && (
            <button
              onClick={() => handleAction(config.primaryAction)}
              className="px-6 py-3 bg-blue-800 text-white font-medium rounded-lg hover:bg-blue-900 transition-colors flex items-center justify-center"
            >
              {config.primaryAction.label}
            </button>
          )}

          {config.secondaryAction && (
            <button
              onClick={() => handleAction(config.secondaryAction)}
              className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              {config.secondaryAction.label}
            </button>
          )}
        </div>

        {/* Additional Help */}
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600">
            Need help?{" "}
            <a href="/support" className="text-blue-600 hover:text-blue-800">
              Contact support
            </a>{" "}
            or check our{" "}
            <a href="/docs" className="text-blue-600 hover:text-blue-800">
              documentation
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

// Specialized component for the companies list page
export const CompaniesEmptyState = ({
  searchQuery = "",
  hasFilters = false,
  onCreateCompany,
}) => {
  return (
    <div className="text-center py-12">
      <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-4">
        <FaBuilding className="h-8 w-8 text-gray-400" />
      </div>

      <h3 className="text-lg font-medium text-gray-900 mb-2">
        {hasFilters || searchQuery ? "No companies found" : "No companies yet"}
      </h3>

      <p className="text-gray-600 max-w-md mx-auto mb-6">
        {hasFilters || searchQuery
          ? "Try adjusting your search or filters to find what you're looking for."
          : "Get started by creating your first company profile."}
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {(hasFilters || searchQuery) && (
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Clear Search & Filters
          </button>
        )}

        <button
          onClick={onCreateCompany}
          className="px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 flex items-center justify-center"
        >
          <FaPlus className="mr-2" />
          Create Company
        </button>
      </div>
    </div>
  );
};

// Error boundary component for company-related errors
export const CompanyErrorBoundary = ({ error, resetError }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
          <FaExclamationTriangle className="h-8 w-8 text-red-600" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Something went wrong
        </h1>
        <p className="text-gray-600 mb-4">
          We encountered an error loading the company data.
        </p>

        {error && (
          <details className="bg-gray-100 p-3 rounded-lg text-left mb-4">
            <summary className="cursor-pointer font-medium">
              Error details
            </summary>
            <pre className="text-sm text-gray-600 mt-2 whitespace-pre-wrap">
              {error.message}
            </pre>
          </details>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={resetError}
            className="px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900"
          >
            Try Again
          </button>
          <button
            onClick={() => (window.location.href = "/companies")}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            Back to Companies
          </button>
        </div>
      </div>
    </div>
  );
};

// Hook for managing company not found state
export const useCompanyNotFound = () => {
  const [notFound, setNotFound] = React.useState(false);
  const [error, setError] = React.useState(null);

  const handleCompanyError = (error) => {
    if (error.response?.status === 404) {
      setNotFound(true);
    } else {
      setError(error);
    }
  };

  const reset = () => {
    setNotFound(false);
    setError(null);
  };

  return {
    notFound,
    error,
    handleCompanyError,
    reset,
  };
};

export default CompanyNotFoundState;
