import React, { useCallback, useState, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@ag-grid-community/styles/ag-grid.css";
import "@ag-grid-community/styles/ag-theme-quartz.css";
import { ModuleRegistry } from "@ag-grid-community/core";
import { ServerSideRowModelModule } from "@ag-grid-enterprise/server-side-row-model";
import Grid from "./Grid";

ModuleRegistry.registerModules([ServerSideRowModelModule]);

const GridExample = () => {
  const [selectedItems, setSelectedItems] = useState([{ name: "" }]);
  /*
  OLD
  const addItem = useCallback((item: any) => {
    setSelectedItems((items) => {
      const exist = items.findIndex(
        (existingItem) => existingItem.name === item.name
      );
      if (exist === -1) {
        return items.concat(item);
      }
      return items;
    });
  }, []);
  */

  const addItem = useCallback((item: any) => {
    const exist = selectedItems.findIndex(
      (existingItem) => existingItem.name === item.name
    );
    if (exist === -1) {
      setSelectedItems((items) => items.concat(item));
    }
  }, []);

  return (
    <>
      Selected items: {selectedItems.map((item: any) => item.name).join(", ")}
      <Grid addItem={addItem} />
    </>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(
  <StrictMode>
    <GridExample />
  </StrictMode>
);
