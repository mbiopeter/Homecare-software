import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { AllCaregiversApi } from './AllCaregiversApi';
import { AllClientsApi } from './AllClientsApi';
import { AllVisitsApi } from './AllVisistsApi';

export const ItemsContext = createContext();

export const FetchItemsProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);

    const [allCaregivers, setAllCaregivers] = useState([]);
    const [allClients, setAllClients] = useState([]);
    const [initialVisits, setInitialVisits] = useState([]);


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [caregivers, clients, visits] = await Promise.all([
                    AllCaregiversApi(),
                    AllClientsApi(),
                    AllVisitsApi(),
                ]);

                setAllCaregivers(caregivers);
                setAllClients(clients);
                setInitialVisits(visits);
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
            initialVisits, setInitialVisits
        }}>
            {children}
        </ItemsContext.Provider>
    );
};
