import React from 'react'

const CustomeTable = ({columns,data}) => {
    
    return (
        <table className="w-full border-collapse">
            <thead className="bg-gray-200 text-gray-700 font-medium sticky top-0">
                <tr>
                    {columns.map((item,index) => (
                        <th className="py-2 px-3 text-[12px] uppercase text-left">{item.name}</th>
                    ))}
                </tr>
            </thead>
            <tbody className="text-gray-700 text-[11px]">
            {data.map((item, index) => (
                <tr key={index} className="border-b border-gray-300 hover:bg-gray-100 transition">
                    {columns.map(col => (
                        <td className="py-2 px-3">{item[col.accessor]} </td>
                    ))}
                </tr>
            ))}
            </tbody>
        </table>
    )
}

export default CustomeTable
