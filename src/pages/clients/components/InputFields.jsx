import React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export const MuiSelectInput = ({ label, name, value, options, onChange }) => (
    <div className="flex flex-col">
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">{label}</label>
        <Autocomplete
        disablePortal
        options={options}
        value={value || ''}
        onChange={(event, newValue) => onChange(name, newValue)}
        renderInput={(params) => (
            <TextField {...params} size="small" variant="outlined" />
        )}
        />
    </div>
);

export const FormInput = ({ label, name, value, onChange, type = 'text', required = false }) => (
    <div className="flex flex-col">
        <label className="text-[13px] mb-[5px] text-gray-700 capitalize">
        {label}{required && <span className="text-red-500"> *</span>}
        </label>
        <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={`Enter ${label}`}
        required={required}
        className="border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
        />
    </div>
);
