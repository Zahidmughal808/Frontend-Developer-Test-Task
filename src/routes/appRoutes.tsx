import React from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "../layout/appLayout";
import Dashboard from "../screens/dashboard";
import PropertyDetails from "../screens/propertyDetails";

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path={"/"}
        element={
          <AppLayout>
            <Dashboard />
          </AppLayout>
        }
      />
      <Route
        path="/property/:id"
        element={
          <AppLayout>
            <PropertyDetails />
          </AppLayout>
        }
      ></Route>
    </Routes>
  );
};

export default AppRoutes;
