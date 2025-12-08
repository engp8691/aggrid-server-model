"use client";

import { createRoot } from "react-dom/client";
import { useCallback, useMemo, useState, StrictMode } from "react";
import { AgGridReact } from "ag-grid-react";
import {
  ColDef,
  GridReadyEvent,
  IServerSideDatasource,
  ModuleRegistry,
  PaginationModule,
  ValidationModule,
} from "ag-grid-community";
import {
  ColumnMenuModule,
  ColumnsToolPanelModule,
  ContextMenuModule,
  ServerSideRowModelModule,
} from "ag-grid-enterprise";

ModuleRegistry.registerModules([
  PaginationModule,
  ColumnsToolPanelModule,
  ColumnMenuModule,
  ContextMenuModule,
  ServerSideRowModelModule,
  ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
]);

interface IOlympicDataWithId {
    name: string;
}

const getServerSideDatasource: () => IServerSideDatasource = () => {
  return {
    getRows: async (params: any) => {
      const blockSize = params.request.endRow - params.request.startRow;
      let url = `https://pokeapi.co/api/v2/berry?offset=${params.request.startRow}&limit=${blockSize}`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);

        params.success({
          rowData: data.results,
          rowCount: data.count,
        });
      } catch (error) {
        console.error(error);
        alert("Error loading data");
        params.fail?.(); // optional, if you want to notify AG Grid of failure
      }
    },
  };
};

const GridPaging = () => {
  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    { field: "name", maxWidth: 75 },
  ]);
  const defaultColDef = useMemo<ColDef>(() => {
    return {
      flex: 1,
      minWidth: 90,
    };
  }, []);

  const onGridReady = useCallback((params: GridReadyEvent) => {
    // create datasource with a reference to the fake server
    const datasource = getServerSideDatasource();
    // register the datasource with the grid
    params.api.setGridOption("serverSideDatasource", datasource);
  }, []);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <AgGridReact<IOlympicDataWithId>
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        rowModelType={"serverSide"}
        pagination={true}
        paginationPageSize={20}
        cacheBlockSize={10}
        onGridReady={onGridReady}
      />
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(
  <StrictMode>
    <GridPaging />
  </StrictMode>
);
