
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


const userRolesResponse = handleFetchRoles();
const currentUserRoles = userRolesResponse[0]?.roles || [];

export const hasRole = (requiredRoles) => {
    const allPossibleRoles = ['Nurse', 'Therapist', 'Physician', 'Admin', 'Case Manager', 'IT Support', 'Billing Specialist'];
    const userHasAllRoles = allPossibleRoles.every(role => currentUserRoles.includes(role));

    if (userHasAllRoles) {
        return true;
    }

    return requiredRoles.some(role => currentUserRoles.includes(role));
};