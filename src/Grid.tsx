import { useMemo, useState, memo } from "react";
import { AgGridReact } from "@ag-grid-community/react";
import { ColDef } from "@ag-grid-community/core";
import "@ag-grid-community/styles/ag-grid.css";
import "@ag-grid-community/styles/ag-theme-alpine.css";
const PAGE_SIZE = 20;

const getServerSideDataSource = () => {
  return {
    getRows: async (params: any) => {
      const blockSize = params.request.endRow - params.request.startRow;
      let url = `https://pokeapi.co/api/v2/berry?offset=${params.request.startRow}&limit=${blockSize}`;

      try {
        const response = await fetch(url)
        const data = await response.json()
        console.log(data)

        params.success({
          rowData: data.results,
          rowCount: data.count,
        })
      } catch (error) {
        console.error(error)
        alert("Error loading data")
        params.fail?.() // optional, if you want to notify AG Grid of failure
      }

    },
  };
};

const Grid = ({ addItem }) => {
  const containerStyle = useMemo(() => ({ height: "1000px" }), []);
  const gridStyle = useMemo(() => ({ height: "100%" }), []);

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([{ field: "name" }]);

  console.log("render grid");

  return (
    <div style={containerStyle}>
      <div style={gridStyle} className="ag-theme-alpine" >
        <AgGridReact
          rowModelType="serverSide"
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={PAGE_SIZE}
          cacheBlockSize={PAGE_SIZE}
          serverSideDatasource={getServerSideDataSource()}
          onRowClicked={(event) => addItem(event.data)}
        />
      </div>
    </div>
  );
};

export default memo(Grid);
