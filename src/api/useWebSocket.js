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


//* Subscribe to a chat topic to listen for incoming messages
export function subscribeToChat(chatId, onMessageReceived) {
    if (stompClient && stompClient.connected) {
        const endpoint = `/topic/chat/${chatId}`;
        const subscription = stompClient.subscribe(endpoint, (message) => {
            if (message.body) {
                try {
                    const parsedMessage = JSON.parse(message.body);
                    onMessageReceived(parsedMessage);
                } catch (error) {
                    console.error("Error parsing message:", error);
                }
            }
        });
        console.log(`Subscribed to chat ${chatId}`);
        return subscription;
    } else {
        console.warn("STOMP client not connected");
        return null;
    }
}

//* Unsubscribe from a chat
export function unsubscribeFromChat(subscription) {
    if (subscription) {
        subscription.unsubscribe();
        console.log("Unsubscribed from chat");
    }
}
