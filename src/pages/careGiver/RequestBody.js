export const UserRequestBody = (data) => {
    return {
        userName: data.username,
        name: `${data.first_name} ${data.middle_name} ${data.last_name}`,
        workEmail: data.work_email,
        email: data.alternate_email,
        password: data.password,
        phone: data.primary_phone,
        chatStatus: data.account_status,
        timeZone: data.time_zone,
        locale: data.locale,
        forcePasswordReset: data.force_password_reset,
        mfaEnabled: data.mfa_enabled,
        firstName: data.first_name,
        lastName: data.last_name,
        middleName: data.middle_name,
        dateOfBirth: data.date_of_birth,
        gender: data.gender,
        workLocation: data.work_location,
        hire_date: data.hire_date,
        probationEndDate: data.probation_end_date,
        endDate: data.end_date,
        supervisor: data.supervisor,
        languages: data.languages,

        caregiver: {
            gender: data.gender,
            phone: data.primary_phone,
            email: data.alternate_email,
            dateOfBirth: data.date_of_birth,
            firstName: data.first_name,
            lastName: data.last_name,
            middleName: data.middle_name,
            nickName: data.preferred_name,
            street: data.street_address,
            city: data.city,
            state: data.state,
            zip: data.postal_code,
            countryName: data.country,

            caregiverEmploymentHistorys: [
                {
                    jobTitle: data.job_title,
                    employmentType: data.employment_type,

                }
            ],

            emergencyContacts: [
                {
                    fullName: data.name,
                    relationship: data.relationship,
                    phone: data.emergency_phone,
                    email: data.emergency_email
                }
            ],

            caregiverAccessSchedule: {
                workDays: data.work_days,
                defaultStartTime: data.default_start_time,
                defaultEndTime: data.default_end_time,
                preferredShifts: data.preferred_shifts,
                maxHoursPerWeek: data.max_hours_per_week,
                minHoursPerWeek: data.min_hours_per_week,
                overtimeAllowed: data.overtime_allowed,
                willingToTravel: data.willing_to_travel,
            },

            caregiverPayDetails: {
                baseRate: data.base_rate,
                payType: data.pay_type,
                currency: data.currency,
                method: data.payout_method,
                note: data.payroll_notes
            },

        },

    }
}