import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs'; 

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

    // Keep reference to WebSocket client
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
                allCaregiverDetails
            ] = await Promise.all([
                AllCaregiversApi(),
                AllClientsApi(),
                AllVisitsApi(),          // initial load via REST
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

    useEffect(() => {
        const token = localStorage.getItem("token");
        let reconnectAttempts = 0;
        let reconnectTimer;
        let subscription;

        const connect = () => {
            const socket = new SockJS(`https://api.clockincare.com/wss`, null, { withCredentials: true });
            const stompClient = Stomp.over(socket);

            //stompClient.debug = (msg) => console.log("STOMP debug:", msg);

            stompClient.connect(
                {},
                () => {
                    //console.log("Connected to STOMP");
                    reconnectAttempts = 0;

                    subscription = stompClient.subscribe("/admin/visit/updates", (message) => {
                        try {
                            const updatedVisit = JSON.parse(message.body);
                            const updates = Array.isArray(updatedVisit) ? updatedVisit : [updatedVisit];

                            setInitialVisits((prev) => {
                                let updatedState = [...prev];

                                updates.forEach((visit) => {
                                    // Case 1: server sends visitCode → normal add/update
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
                                    // Case 2: server sends visitId → delete by matching visitCode == visitId
                                    else if (visit.visitId) {
                                        updatedState = updatedState.filter(
                                            (v) => v.visitCode !== visit.visitId
                                        );
                                    }
                                });

                                return updatedState;
                            });

                            //console.log(`Web sockets array`, JSON.stringify(updates, null, 4));
                        } catch (err) {
                            //console.error("Failed to parse WS message:", err);
                        }
                    });
                },
                (error) => {
                    //console.error("STOMP connection error:", error);
                    reconnectAttempts++;
                    const delay = Math.min(1000 * 2 ** reconnectAttempts, 30000);

                    reconnectTimer = setTimeout(() => {
                        //console.log(`♻️ Reconnecting (attempt ${reconnectAttempts})...`);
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
                stompClientRef.current.disconnect(() => console.log("Disconnected from STOMP"));
            }
        };
    }, []);
    const manualRefresh = () => {
        setRefresh(prev => prev + 1);
    };

    return (
        <ItemsContext.Provider value={{
            loading,
            allCaregivers, setAllCaregivers,
            allClients, setAllClients,
            initialVisits, setInitialVisits,   // now live via WS
            shiftTemplates, setShiftTemplates,
            visitTypes, setVisitTypes,
            manualRefresh,
            allClientDetails, allCaregiverDetails
        }}>
            {children}
        </ItemsContext.Provider>
    );
};
