import SockJS from "sockjs-client";
import Stomp from "stompjs";

let stompClient = null;


export function connect(onConnected, onError) {
    const socket = new SockJS("https://api.clockincare.com/wss", null, { withCredentials: true });
    stompClient = Stomp.over(socket);

    stompClient.debug = console.log;

    stompClient.connect({}, onConnected, onError);
}

export function sendWebsocketMessage(endpoint, message) {
    if (message && stompClient && stompClient.connected) {
        stompClient.send(endpoint, {}, JSON.stringify(message));
        console.log("WebSocket message sent:");
    } else {
        console.warn("STOMP not connected or message empty", message);
    }
}
