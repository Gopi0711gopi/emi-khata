import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { CustomerList } from "./pages/CustomerList";
import { AddCustomer } from "./pages/AddCustomer";
import { CustomerDetails } from "./pages/CustomerDetails";
import { EMIPayment } from "./pages/EMIPayment";
import { Reports } from "./pages/Reports";
import { Settings } from "./pages/Settings";
import { Calculator } from "./pages/Calculator";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "customers", Component: CustomerList },
      { path: "customers/add", Component: AddCustomer },
      { path: "customers/:id", Component: CustomerDetails },
      { path: "customers/:customerId/emi/:emiId/pay", Component: EMIPayment },
      { path: "calculator", Component: Calculator },
      { path: "reports", Component: Reports },
      { path: "settings", Component: Settings },
    ],
  },
]);