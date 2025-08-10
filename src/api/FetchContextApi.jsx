import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { AllCaregiversApi } from './AllCaregiversApi';
import { AllClientsApi } from './AllClientsApi';
import { AllVisitsApi } from './AllVisistsApi';
import { ShiftTyppesApi } from './ShiftTypesApi';

export const ItemsContext = createContext();

export const FetchItemsProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);

    const [allCaregivers, setAllCaregivers] = useState([]);
    const [allClients, setAllClients] = useState([]);
    const [initialVisits, setInitialVisits] = useState([]);
    const [shiftTemplates, setShiftTemplates] = useState([]);


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [caregivers, clients, visits, shifts] = await Promise.all([
                    AllCaregiversApi(),
                    AllClientsApi(),
                    AllVisitsApi(),
                    ShiftTyppesApi()
                ]);

                setAllCaregivers(caregivers);
                setAllClients(clients);
                setInitialVisits(visits);
                setShiftTemplates(shifts);
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData()
    }, []);


    return (
        <ItemsContext.Provider value={{
            loading,
            allCaregivers, setAllCaregivers,
            allClients, setAllClients,
            initialVisits, setInitialVisits,
            shiftTemplates, setShiftTemplates
        }}>
            {children}
        </ItemsContext.Provider>
    );
};
