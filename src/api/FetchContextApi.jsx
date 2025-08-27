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

        const connect = () => {
            try {
                const socket = new SockJS("https://api.clockincare.com/wss?Authorization=Bearer_eyJhbGciOiJIUzM4NCJ9.eyJvcmdhbml6YXRpb25JZCI6Im9yZ2FuaXphdGlvbklkIiwiZnVsbE5hbWUiOiJKZW1pbWEgQXdpdGkiLCJzdWIiOiJqZW1pbWFAZ21haWwuY29tIiwiaWF0IjoxNzU2MjkzMzUxLCJleHAiOjE3NTY3MjUzNTEsImF1dGhvcml0aWVzIjpbIlBFUk1JU1NJT05fVVNFUl9GRVRDSCIsIlJPTEVfQURNSU4iXX0.kIPD2PKV5ma2Nl_mdA0pFD38sldzycbWMAJcdqLiZtX8te6GiCEbKn-3Fd5mRrFb",null, { withCredentials: true });
                const stompClient = Stomp.over(socket);

                stompClient.debug = (msg) => console.log("STOMP debug:", msg);

                //stompClient.debug = null;

                stompClient.connect(
                    { /* Authorization: `Bearer ${token}` */ },
                    () => {
                        console.log(" Connected to STOMP");
                        reconnectAttempts = 0;

                        stompClient.subscribe("/user/queue/messages", (message) => {
                            try {
                                const updatedVisit = JSON.parse(message.body);
                                setInitialVisits((prev) => {
                                    const exists = prev.find((v) => v.id === updatedVisit.id);
                                    return exists
                                        ? prev.map((v) => (v.id === updatedVisit.id ? updatedVisit : v))
                                        : [...prev, updatedVisit];
                                });
                            } catch (err) {
                                console.error("Failed to parse WS message:", err);
                            }
                        });
                    },
                    (error) => {
                        console.error("STOMP connection error:", error);

                        reconnectAttempts++;
                        const delay = Math.min(1000 * 2 ** reconnectAttempts, 30000);

                        reconnectTimer = setTimeout(() => {
                            console.log(`♻️ Reconnecting (attempt ${reconnectAttempts})...`);
                            connect();
                        }, delay);
                    }
                );

                stompClientRef.current = stompClient;
            } catch (err) {
                console.error("❌Failed to init SockJS/STOMP:", err);
            }
        };

        connect();

        return () => {
            if (reconnectTimer) clearTimeout(reconnectTimer);
            if (stompClientRef.current && stompClientRef.current.connected) {
                stompClientRef.current.disconnect(() => {
                    console.log("🔌 Disconnected from STOMP");
                });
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
