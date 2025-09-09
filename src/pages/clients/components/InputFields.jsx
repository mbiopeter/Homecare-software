import React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export const MuiSelectInput = ({
    label,
    name,
    value,
    options,
    onChange,
    required = false,
    error
}) => {
    const errorMessage = typeof error === 'string' ? error : error?.message || '';

    return (
        <div className="flex flex-col">
            <label className={`text-[13px] mb-[5px] capitalize ${errorMessage ? 'text-red-500' : 'text-black'}`}>
                {errorMessage || label}
                {required && !errorMessage && <span className="text-red-500"> *</span>}
            </label>
            <Autocomplete
                disablePortal
                options={options}
                value={value || ''}
                onChange={(event, newValue) => onChange(name, newValue)}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        className='retro-input border-black'
                        variant="outlined"
                    />
                )}
            />
        </div>
    );
};

export const FormInput = ({
    label,
    name,
    value,
    onChange,
    type = 'text',
    required = false,
    error
}) => {
    const errorMessage = typeof error === 'string' ? error : error?.message || '';
    return (
        <div className="flex flex-col">
            <label className={`text-[13px] mb-[5px] capitalize ${errorMessage ? 'text-red-500' : 'text-black'}`}>
                {errorMessage || label}
                {required && !errorMessage && <span className="text-red-500"> *</span>}
            </label>
            <input
                name={name}
                value={value}
                onChange={onChange}
                type={type}
                placeholder={`Enter ${label}`}
                required={required}
                className={`border border-black ${errorMessage ? 'border-red-500' : 'border-gray-300'} retro-input`}
            />
        </div>
    );
};
