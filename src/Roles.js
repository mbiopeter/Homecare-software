
const LOCAL_STORAGE_KEY = 'userRolesPermissions';
export const handleFetchRoles = () => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    let parsedStored = stored ? JSON.parse(stored) : [];
    return parsedStored;
}

export const handleFetchSpecificUser = () => {
    const id = Number(localStorage.getItem('UserId'));
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!stored || !id) return null;

    const parsed = JSON.parse(stored);
    const user = parsed.find((u) => u.id === id);

    return user?.permissions || null;
};
export const userRolesAndPermissions = handleFetchSpecificUser();