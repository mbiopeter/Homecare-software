import React, { createContext, useState, useEffect, useCallback } from 'react';
import { AllCaregiverDetailsApi, AllCaregiversApi } from './AllCaregiversApi';
import { AllClientDetailsApi, AllClientsApi } from './AllClientsApi';
import { AllVisitsApi, AllVisitTypesApi } from './AllVisistsApi';
import { ShiftTyppesApi } from './ShiftTypesApi';

export const ItemsContext = createContext();

export const FetchItemsProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(0);

    const [allCaregivers, setAllCaregivers] = useState([]);
    const [allClients, setAllClients] = useState([]);
    const [initialVisits, setInitialVisits] = useState([]);
    const [shiftTemplates, setShiftTemplates] = useState([]);
    const [visitTypes, setVisitTypes] = useState([]);
    const [allClientDetails, setAllClientDetails] = useState([]);
    const [allCaregiverDetails, setAllCaregiverDetails] = useState([]);


    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [caregivers, clients, visits, shifts, visitType, allClientDetails, allCaregiverDetails] = await Promise.all([
                AllCaregiversApi(),
                AllClientsApi(),
                AllVisitsApi(),
                ShiftTyppesApi(),
                AllVisitTypesApi(),
                AllClientDetailsApi(),
                AllCaregiverDetailsApi(),
            ]);
            setAllCaregivers(caregivers);
            setAllClients(clients);
            setInitialVisits(visits);
            setShiftTemplates(shifts);
            setVisitTypes(visitType);
            setAllClientDetails(allClientDetails);
            setAllCaregiverDetails(allCaregiverDetails);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [refresh, fetchData]);

/*     useEffect(() => {
        const saved = localStorage.getItem('calendar_settings');
        const parsed = saved ? JSON.parse(saved) : { autoRefreshInterval: 5 };

        const intervalMinutes = parsed.autoRefreshInterval || 60;
        const intervalMs = intervalMinutes * 60 * 1000;

        const interval = setInterval(() => {
            setRefresh(prev => prev + 1);
        }, intervalMs);

        return () => clearInterval(interval);
    }, []); */

    const manualRefresh = () => {
        setRefresh(prev => prev + 1);
    };

    return (
        <ItemsContext.Provider value={{
            loading,
            allCaregivers, setAllCaregivers,
            allClients, setAllClients,
            initialVisits, setInitialVisits,
            shiftTemplates, setShiftTemplates,
            visitTypes, setVisitTypes,
            manualRefresh,
            allClientDetails,allCaregiverDetails
        }}>
            {children}
        </ItemsContext.Provider>
    );
};
