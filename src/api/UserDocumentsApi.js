import axios from "axios";

/** Convert base64 string into object URL */
function base64ToObjectUrl(base64, contentType) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: contentType });
    return URL.createObjectURL(blob);
}

/** Fetch user documents and convert base64 to object URL */
export const UserDocumentsApi = async (userType, userId) => {
    try {
        const documentEndPoint =
            userType === "caregiver"
                ? `https://api.clockincare.com/FQL/sys?token=B%2BnDV6dgPk52vn1YLaBxMs7pu134wVZb4TSgEpBjStlALHqNXQUeQrLIXu7Ts5sN62pYOi%2F9LGG6A0Yb1wvGEypslisYkq%2Bf5wrKfOgIeut%2BOto1q9kLQKM213LEl9IwkpHAMw2lREYmQJpHAEiDbak26jVFDDeUNM9NPTv3d8fXnNP2vbPMog%2FrYFTWPXe%2FzUjUDcwJAp%2FZ0A5m%2BI4ubb6YupF75%2FI6ycrKNP86wvBN%2FmrBwUgMEgXRMbaByaPeuarke61z2UOdHXI4FYf0ngk3MuOHufDIT5FN5my2%2Fcgc5jE%2ByNfX9hNgHwF1xJJJHGmizGR3oE%2B0UM0%2B&ref=CaregiverWithBase64Data&caregiverId=${userId}`
                : `https://api.clockincare.com/FQL/sys?token=Q3b8H4HfJw7B%2FaVCKT9s%2F7MmKTpGbZQXniiPRJTglyIHjPEUijCnEFWzmkxnmQjWlMCeBSoEXkiEn6rRR1jwLimFo9VMt4vQ5yMfxXpW1mRfK%2FD9yZFZprVh%2F4nyN6LX31GgBykGmIpbfoJ4IrfxDt6APlUyYb7r7BpKDb4%2FgUs5a2Rm7DZig5VL4KaNfx5CsneDI0S546DfvRZ%2BlDnM%2F33lwZg4mRWMFHFc8UbHG0N621EVoz7mo50PvCKWGHsQj4jvIHsLHewD2dBDC%2BRx426OqYk7A7qo7bkuyQupR3a8rMZ0x7f3evnKQK8I&clientId=${userId}`;

        const response = await axios.get(documentEndPoint, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        });

        const rawData = Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.data?.data)
                ? response.data.data
                : [];

        // Flatten to just documents, without caregiverId/clientId
        const documents = rawData.flatMap((user) =>
            (user.documents || []).map(({ base64Data, ...rest }) => ({
                ...rest,
                url: base64ToObjectUrl(base64Data, rest.type),
            }))
        );
        console.log('Documents', JSON.stringify(documents, null, 4));
        return documents;

    } catch (error) {
        console.error("Failed to fetch Documents:", error);
        return [];
    }
};

export const DeleteDocumentrApi = async (userType, docId) => {
    try {
        const documentType = userType === 'caregiver' ? 'CaregiverAttachment' : 'ClientAttachment';
        const response = await axios.delete(`https://api.clockincare.com/${documentType}/${docId} `, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        return response;
    } catch (error) {
        console.error(`Failed to delete ${datatype}:`, error);
    }
};
