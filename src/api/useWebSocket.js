import SockJS from "sockjs-client";
import Stomp from "stompjs";

let stompClient = null;


export function connect(onConnected, onError) {
    const socket = new SockJS("https://api.clockincare.com/wss", null, { withCredentials: true });
    stompClient = Stomp.over(socket);

    stompClient.debug = console.log;

    stompClient.connect({}, onConnected, onError);
}

//* send websockect message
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


//* Subscribe to notifications for a specific user
export function subscribeToNotification(userId, onNotificationReceived) {
    if (stompClient && stompClient.connected) {
        // Private queue (user-specific)
        const endpoint = `/queue/notification-${userId}`;

        const subscription = stompClient.subscribe(endpoint, (message) => {
            if (message.body) {
                try {
                    const parsedNotification = JSON.parse(message.body);
                    onNotificationReceived(parsedNotification);
                } catch (error) {
                    console.error("Error parsing notification:", error);
                }
            }
        });

        console.log(`Subscribed to notifications for user ${userId}`);
        return subscription;
    } else {
        console.warn("STOMP client not connected");
        return null;
    }
}

//* Mark message as read
export function markMessageAsRead(messageId, chatId) {
    if (!messageId || !chatId) {
        console.warn("Missing messageId or chatId");
        return;
    }

    const payload = {
        messageId,
        chatId,
    };

    sendWebsocketMessage("/app/chat/messageread", payload);
    console.log("Marked message as READ:", payload);
}


//* Mark message as delivered
export function markMessageAsDelivered(messageId, chatId) {
    if (!messageId || !chatId) {
        console.warn("Missing messageId or chatId");
        return;
    }

    const payload = {
        messageId,
        chatId,
    };

    sendWebsocketMessage("/app/chat/messagedelivered", payload);
    //console.log("Marked message as DELIVERED:", payload);
}


//* Unsubscribe from any subscription
export function unsubscribe(subscription) {
    if (subscription) {
        subscription.unsubscribe();
        console.log("Unsubscribed");
    }
}