import React, { createContext, useState, useEffect, useCallback, useRef, useContext } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs'; 

import { AllCaregiverDetailsApi, AllCaregiversApi } from './AllCaregiversApi';
import { AllClientDetailsApi, AllClientsApi } from './AllClientsApi';
import { AllVisitsApi, AllVisitTypesApi } from './AllVisistsApi';
import { ShiftTyppesApi } from './ShiftTypesApi';
import { MyChatsApi, SpecificChatsApi } from './Chat';


const LOCAL_STORAGE_KEY = 'userRolesPermissions';

const getInitialRoles = () => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
};

export const UserRolesContext = createContext({
    roles: [],
    updateRoles: () => {},
    fetchRoles: () => [],
    fetchSpecificUserRoles: () => [],
    hasRole: () => false,
});

export const useUserRoles = () => {
    const context = useContext(UserRolesContext);
    if (!context) {
        throw new Error('useUserRoles must be used within a UserRolesProvider');
    }
    return context;
};

export const UserRolesProvider = ({ children }) => {
    const [userRoles, setUserRoles] = useState(getInitialRoles());

    const updateRoles = (newRolesArray) => {
        if (Array.isArray(newRolesArray)) {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newRolesArray));
            setUserRoles(newRolesArray);
        } else {
            console.error("updateRoles received a non-array value:", newRolesArray);
        }
    };

    const fetchRoles = () => {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    };

    const fetchSpecificUserRoles = () => {
        const id = Number(localStorage.getItem('UserId'));
        if (!id) return [];

        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!stored) return [];

        const parsed = JSON.parse(stored);
        const user = parsed.find((u) => u.id === id);

        return user?.roles || [];
    };

    const hasRole = (requiredRoles) => {
        if (!requiredRoles || requiredRoles.length === 0) return false;
        const currentUserRoles = fetchSpecificUserRoles();
        return requiredRoles.some(role => currentUserRoles.includes(role));
    };

    useEffect(() => {
        const syncRoles = () => {
            const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
            setUserRoles(stored ? JSON.parse(stored) : []);
        };

        window.addEventListener('storage', syncRoles);
        return () => window.removeEventListener('storage', syncRoles);
    }, []);

    return (
        <UserRolesContext.Provider value={{
            roles: userRoles,
            updateRoles,
            fetchRoles,
            fetchSpecificUserRoles,
            hasRole,
        }}>
            {children}
        </UserRolesContext.Provider>
    );
};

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
    const [allMyChats, setAllMyChats] = useState([]);

    const stompClientRef = useRef(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [
                caregivers,
                clients,
                visits,
                shifts,
                visitType,
                allClientDetails,
                allCaregiverDetails,
                myChats
            ] = await Promise.all([
                AllCaregiversApi(),
                AllClientsApi(),
                AllVisitsApi(),
                ShiftTyppesApi(),
                AllVisitTypesApi(),
                AllClientDetailsApi(),
                AllCaregiverDetailsApi(),
                MyChatsApi(),

            ]);

            setAllCaregivers(caregivers);
            setAllClients(clients);
            setInitialVisits(visits);
            setShiftTemplates(shifts);
            setVisitTypes(visitType);
            setAllClientDetails(allClientDetails);
            setAllCaregiverDetails(allCaregiverDetails);
            setAllMyChats(myChats);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [refresh, fetchData]);

    useEffect(() => {
        let reconnectAttempts = 0;
        let reconnectTimer;
        let subscription;

        const connect = () => {
            const socket = new SockJS(`https://api.clockincare.com/wss`, null, { withCredentials: true });
            const stompClient = Stomp.over(socket);

            stompClient.connect(
                {},
                () => {
                    reconnectAttempts = 0;
                    subscription = stompClient.subscribe("/admin/visit/updates", (message) => {
                        try {
                            const updatedVisit = JSON.parse(message.body);
                            const updates = Array.isArray(updatedVisit.data) ? updatedVisit.data : [updatedVisit.data];
                            const normalizedUpdates = updates.map((visit) => {
                                if (visit && visit.status !== undefined) {
                                    return { ...visit, type: visit.status, status: undefined };
                                }
                                return visit;
                            });
                            setInitialVisits((prev) => {
                                let updatedState = [...prev];
                                normalizedUpdates.forEach((visit) => {
                                    if (visit.visitCode) {
                                        const exists = updatedState.find((v) => v.visitCode === visit.visitCode);
                                        if (exists) {
                                            updatedState = updatedState.map((v) =>
                                                v.visitCode === visit.visitCode ? visit : v
                                            );
                                        } else {
                                            updatedState = [...updatedState, visit];
                                        }
                                    }
                                    else if (visit.visitId) {
                                        updatedState = updatedState.filter(
                                            (v) => v.visitCode !== visit.visitId
                                        );
                                    }
                                });
                                return updatedState;
                            });
                        } catch (err) {
                        }
                    });
                },
                (error) => {
                    reconnectAttempts++;
                    const delay = Math.min(1000 * 2 ** reconnectAttempts, 30000);

                    reconnectTimer = setTimeout(() => {
                        connect();
                    }, delay);
                }
            );

            stompClientRef.current = stompClient;
        };

        connect();

        return () => {
            if (reconnectTimer) clearTimeout(reconnectTimer);
            if (subscription) {
                subscription.unsubscribe();
            }
            if (stompClientRef.current && stompClientRef.current.connected) {
            }
        };
    }, []);
    
    const manualRefresh = () => {
        setRefresh(prev => prev + 1);
    };

    return (
        <ItemsContext.Provider value={{
            loading,setLoading,
            allCaregivers, setAllCaregivers,
            allClients, setAllClients,
            initialVisits, setInitialVisits,
            shiftTemplates, setShiftTemplates,
            visitTypes, setVisitTypes,
            manualRefresh,
            allClientDetails, allCaregiverDetails,
            allMyChats
        }}>
            {children}
        </ItemsContext.Provider>
    );
};