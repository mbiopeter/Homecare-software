import React, { createContext, useState, useEffect, useCallback, useRef, useContext } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

import { AllCaregiverDetailsApi, AllCaregiversApi } from './AllCaregiversApi';
import { AllClientDetailsApi, AllClientsApi } from './AllClientsApi';
import { AllVisitsApi, AllVisitTypesApi } from './AllVisistsApi';
import { ShiftTyppesApi } from './ShiftTypesApi';
import { MyChatsApi } from './Chat';

// --------------------
// UserRolesContext
// --------------------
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

// --------------------
// Global Data
// --------------------
let globalCaregivers = [];
let globalClients = [];
let globalShifts = [];
let globalVisitTypes = [];
let globalClientDetails = [];
let globalCaregiverDetails = [];
let globalMyChats = [];

export const getGlobalCaregivers = () => globalCaregivers;
export const getGlobalClients = () => globalClients;
export const getGlobalShifts = () => globalShifts;
export const getGlobalVisitTypes = () => globalVisitTypes;
export const getGlobalClientDetails = () => globalClientDetails;
export const getGlobalCaregiverDetails = () => globalCaregiverDetails;
export const getGlobalMyChats = () => globalMyChats;

export const VisitsContext = createContext();

export const VisitsProvider = ({ children }) => {
    const [initialVisits, setInitialVisits] = useState([]);
    const [loading, setLoading] = useState(false);
    const stompClientRef = useRef(null);

    const fetchCaregiver = async () => {
        setLoading(true);
        try {
            const data = await AllCaregiversApi();
            globalCaregivers = data;
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchClients = async () => {
        setLoading(true);
        try {
            const data = await AllClientsApi();
            globalClients = data;
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


    const fetchVisits = async () => {
        setLoading(true);
        try{
            const data = await AllVisitsApi();
            setInitialVisits(data)
        }catch(error){
            console.log(error)
        }finally{
            setLoading(false);
        }
    }

    const fetchGlobalData = async () => {
        setLoading(true);
        try {
            const results = await Promise.allSettled([
                AllCaregiversApi(),
                AllClientsApi(),
                ShiftTyppesApi(),
                AllVisitTypesApi(),
                AllClientDetailsApi(),
                AllCaregiverDetailsApi(),
                MyChatsApi()
            ]);

            // Map results to globals
            results.forEach((res, idx) => {
                if (res.status === "fulfilled") {
                    switch (idx) {
                        case 0: globalCaregivers = res.value; break;
                        case 1: globalClients = res.value; break;
                        case 2: globalShifts = res.value; break;
                        case 3: globalVisitTypes = res.value; break;
                        case 4: globalClientDetails = res.value; break;
                        case 5: globalCaregiverDetails = res.value; break;
                        case 6: globalMyChats = res.value; break;
                    }
                } else {
                    console.error(`API call ${idx} failed:`, res.reason);
                }
            });
        } catch (err) {
            console.error("Unexpected error in fetchGlobalData:", err);
        } finally {
            setLoading(false);
        }
    };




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
                            setInitialVisits((prev) => {
                                let updatedState = [...prev];
                                updates.forEach((visit) => {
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
        fetchVisits();
    };

    return (
        <VisitsContext.Provider value={{ initialVisits,setInitialVisits, loading, manualRefresh, fetchVisits,fetchGlobalData, fetchCaregiver,fetchClients  }}>
            {children}
        </VisitsContext.Provider>
    );
};

