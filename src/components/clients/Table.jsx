import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Link } from "react-router-dom";

import PersonIcon from '@mui/icons-material/Person';
import ListIcon from '@mui/icons-material/List';
import InsertInvitationIcon from '@mui/icons-material/InsertInvitation';
import EmailIcon from '@mui/icons-material/Email';

const Action = () => {
    return (
        <div className="flex flex-row gap-[10px] items-center justify-center">
            <PersonIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <ListIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <InsertInvitationIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
            <EmailIcon className="text-[#296FB4FF] cursor-pointer" fontSize='small' />
        </div>
    );
};

const Table = ({ columns, data }) => {
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(18);

    const nameBodyTemplate = (rowData) => {
        return (
            <Link to={`/clients/profile/${rowData.name}`} style={{ color: "blue", textDecoration: "none" }}>
                {rowData.name}
            </Link>
        );
    };

    const actionBodyTemplate = (rowData) => {
        return rowData.action ? <Action /> : null;
    };

    return (
        <div style={{ width: "100%", overflowX: "auto"}}>
            <DataTable
                value={data}
                scrollable
                scrollHeight="75vh"
                size="small"
                stripedRows
                rowClassName={(rowData, index) => ({
                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8f9fa",
                })}
                style={{ minWidth: "100%", borderCollapse: "collapse", fontSize: "12px" }}
                paginator
                rows={rows}
                totalRecords={data.length}
                first={first}
                onPage={(e) => {
                    setFirst(e.first);
                    setRows(e.rows);
                }}>
                {columns.map((col) => (
                    <Column
                        key={col.field}
                        field={col.field}
                        header={col.header}
                        headerStyle={{
                            backgroundColor: "#1976d2",
                            color: "white",
                            padding: "10px",
                            textTransform:'uppercase',
                            textAlign: "left",
                            fontSize: "10px",
                            borderRight: "1px solid #ddd",
                            position: "sticky",
                            top: "0",
                            zIndex: "2",
                        }}
                        bodyStyle={{
                            padding: "10px",
                            borderBottom: "1px solid #ddd",
                            borderRight: "1px solid #ddd",
                        }}
                        body={col.field === "name" ? nameBodyTemplate : col.field === "action" ? actionBodyTemplate : null}
                    />
                ))}
            </DataTable>
        </div>
    );
};

export default Table;
