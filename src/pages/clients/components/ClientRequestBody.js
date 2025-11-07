export const clientRequestBody = async (form) => {
    return {
        country: {
            countryId: form.country
        },
        accountLocked: false,
        enabled: true,
        firstName: form.firstName,
        middleName: form.middleName,
        lastName: form.lastName,
        email: form.email,
        userName: form.firstName + form.middleName + form.lastName + form.age,
        phone: form.phone,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        defaultPasswordChanged: false,
        client: {
            name: form.firstName + ' ' + form.lastName,
            isActive: false,
            firstName: form.firstName,
            middleName: form.middleName,
            lastName: form.lastName,
            nickName: form.nickName,
            gender: form.gender,
            dateOfBirth: form.dateOfBirth,
            age: form.age,
            race: form.race,
            occupation: form.occupation,
            maritalStatus: form.maritalStatus,
            phone: form.phone,
            email: form.email,
        },
    }
}