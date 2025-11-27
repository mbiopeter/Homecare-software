import { useState, useMemo } from "react";
import { RetroMultiStepModal } from "../../components/RetroModal"; 

export default function CreateUserMultiStepModal() {
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        // Step 1: Account & Login
        username: "",
        work_email: "",
        alternate_email: "",
        password: "",
        password_confirmation: "",
        primary_phone: "",
        account_status: "Active", // Default option
        time_zone: "",
        locale: "en-US", // Default option
        force_password_reset: false,
        mfa_enabled: false,

        // Step 2: Personal Information
        first_name: "",
        middle_name: "",
        last_name: "",
        preferred_name: "",
        date_of_birth: "",
        gender: "",
        mobile_phone: "",
        street_address: "",
        city: "",
        state: "",
        postal_code: "",
        country: "",
        government_id: "",
        profile_photo: null,

        // Step 3: Employment Details
        employee_id: "",
        job_title: "",
        department: "",
        employment_type: "Full-time", 
        work_location: "",
        employment_status: "Onboarding", 
        hire_date: "",
        probation_end_date: "",
        end_date: "",
        supervisor: "",

        // Step 4: Access & Roles / Schedule & Availability
        primary_role: "Caregiver", 
        additional_roles: "",
        access_scope: "Assigned clients only", 
        can_approve_timesheets: false,
        can_view_payroll: false,
        can_manage_users: false,
        work_days: "",
        default_start_time: "",
        default_end_time: "",
        preferred_shifts: "",
        max_hours_per_week: "",
        min_hours_per_week: "",
        overtime_allowed: false,
        willing_to_travel: false,

        // Step 5: Emergency Contact / Skills / Payroll / Notes
        emergency_name: "",
        emergency_relationship: "",
        emergency_phone: "",
        emergency_email: "",
        license_type: "",
        license_number: "",
        license_expiry: "",
        certifications: "",
        languages: "",
        pay_type: "Hourly",
        base_rate: "",
        currency: "",
        payout_method: "Direct deposit",
        payroll_notes: "",
        notification_preferences: "",
        tags: "",
        internal_notes: "",
    });

    const steps = [
        "Account & Login",
        "Personal Info & Address",
        "Employment Details",
        "Access & Schedule",
        "Sensitive & Notes"
    ];

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (type === 'file' ? files[0] : value),
        }));
    };

    // The function to collect all form data and create the request body
    const handleSave = () => {
        const requestBody = {
            account: {
                username: formData.username,
                work_email: formData.work_email,
                alternate_email: formData.alternate_email,
                password: formData.password,
                password_confirmation: formData.password_confirmation,
                primary_phone: formData.primary_phone,
                account_status: formData.account_status,
                time_zone: formData.time_zone,
                locale: formData.locale,
                force_password_reset: formData.force_password_reset,
                mfa_enabled: formData.mfa_enabled,
            },
            personal_info: {
                first_name: formData.first_name,
                middle_name: formData.middle_name,
                last_name: formData.last_name,
                preferred_name: formData.preferred_name,
                date_of_birth: formData.date_of_birth,
                gender: formData.gender,
                mobile_phone: formData.mobile_phone,
                street_address: formData.street_address,
                city: formData.city,
                state: formData.state,
                postal_code: formData.postal_code,
                country: formData.country,
                profile_photo: formData.profile_photo ? formData.profile_photo.name : null, 
            },
            employment: {
                employee_id: formData.employee_id,
                job_title: formData.job_title,
                department: formData.department,
                employment_type: formData.employment_type,
                work_location: formData.work_location,
                employment_status: formData.employment_status,
                hire_date: formData.hire_date,
                probation_end_date: formData.probation_end_date,
                end_date: formData.end_date,
                supervisor: formData.supervisor,
            },
            access_schedule: {
                primary_role: formData.primary_role,
                additional_roles: formData.additional_roles.split(',').map(s => s.trim()).filter(s => s),
                access_scope: formData.access_scope,
                can_approve_timesheets: formData.can_approve_timesheets,
                can_view_payroll: formData.can_view_payroll,
                can_manage_users: formData.can_manage_users,
                work_days: formData.work_days,
                default_start_time: formData.default_start_time,
                default_end_time: formData.default_end_time,
                preferred_shifts: formData.preferred_shifts,
                max_hours_per_week: parseInt(formData.max_hours_per_week) || null,
                min_hours_per_week: parseInt(formData.min_hours_per_week) || null,
                overtime_allowed: formData.overtime_allowed,
                willing_to_travel: formData.willing_to_travel,
            },
            miscellaneous: {
                emergency_contact: {
                    name: formData.emergency_name,
                    relationship: formData.emergency_relationship,
                    phone: formData.emergency_phone,
                    email: formData.emergency_email,
                },
                license: {
                    type: formData.license_type,
                    number: formData.license_number,
                    expiry: formData.license_expiry,
                    certifications: formData.certifications.split(',').map(s => s.trim()).filter(s => s),
                },
                languages: formData.languages,
                payroll: {
                    pay_type: formData.pay_type,
                    base_rate: parseFloat(formData.base_rate) || null,
                    currency: formData.currency,
                    payout_method: formData.payout_method,
                    payroll_notes: formData.payroll_notes,
                },
                preferences: {
                    notification_preferences: formData.notification_preferences,
                    tags: formData.tags.split(',').map(s => s.trim()).filter(s => s),
                    internal_notes: formData.internal_notes,
                }
            }
        };

        console.log("Request Body:", JSON.stringify(requestBody, null, 4));


        setOpen(false);
    };

    const handleSkip = (step) => {
        console.log(`Skipped step ${step + 1}`);
        setOpen(false);
    };

    const inputClass = "w-full text-sm retro-input";
    const checkboxClass = "h-4 w-4 rounded border-slate-600 bg-slate-900 text-black focus:ring-brand-600";
    const labelClass = "block text-xs font-medium text-black mb-1";
    const gridClass = "grid gap-4 md:grid-cols-3";
    const sectionTitleClass = "text-sm font-semibold text-black";
    const sectionPClass = "text-xs text-slate-900";
    
    // Component content grouped by steps
    const stepContents = useMemo(() => [
        // Step 1: Account & Login
        <div key={0} className="space-y-6">
            <h2 className={sectionTitleClass}>Account &amp; Login</h2>
            <div className={gridClass}>
                <div className="md:col-span-1">
                    <label className={labelClass}>Username</label>
                    <input type="text" name="username" value={formData.username} onChange={handleChange} className={inputClass} placeholder="e.g. d.maina"/>
                </div>
                <div className="md:col-span-1">
                    <label className={labelClass}>Work email</label>
                    <input type="email" name="work_email" value={formData.work_email} onChange={handleChange} className={inputClass} placeholder="name@company.com"/>
                </div>
                <div className="md:col-span-1">
                    <label className={labelClass}>Alternate email (optional)</label>
                    <input type="email" name="alternate_email" value={formData.alternate_email} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="personal@email.com"/>
                </div>

                <div>
                    <label className={labelClass}>Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} className={inputClass} placeholder="Set temporary password"/>
                </div>
                <div>
                    <label className={labelClass}>Confirm password</label>
                    <input type="password" name="password_confirmation" value={formData.password_confirmation} onChange={handleChange} className={inputClass}/>
                </div>
                <div>
                    <label className={labelClass}>Primary phone (login / 2FA)</label>
                    <input type="tel" name="primary_phone" value={formData.primary_phone} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="+1 (555) 000-0000"/>
                </div>

                <div>
                    <label className={labelClass}>Account status</label>
                    <select name="account_status" value={formData.account_status} onChange={handleChange} className={inputClass}>
                        <option>Active</option>
                        <option>Pending activation</option>
                        <option>Suspended</option>
                        <option>Terminated</option>
                    </select>
                </div>
                <div>
                    <label className={labelClass}>Time zone</label>
                    <input type="text" name="time_zone" value={formData.time_zone} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="America/Los_Angeles"/>
                </div>
                <div>
                    <label className={labelClass}>Language / Locale</label>
                    <select name="locale" value={formData.locale} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}>
                        <option value="en-US">English (US)</option>
                        <option value="en-GB">English (UK)</option>
                        <option value="fr-FR">French</option>
                        <option value="es-ES">Spanish</option>
                    </select>
                </div>

                <div className="flex items-center gap-2 md:col-span-3">
                    <input id="force_reset" type="checkbox" name="force_password_reset" checked={formData.force_password_reset} onChange={handleChange} className={checkboxClass}/>
                    <label htmlFor="force_reset" className="text-xs text-black">
                        Force password reset on first login
                    </label>
                </div>
                <div className="flex items-center gap-2 md:col-span-3">
                    <input id="mfa_enabled" type="checkbox" name="mfa_enabled" checked={formData.mfa_enabled} onChange={handleChange} className={checkboxClass}/>
                    <label htmlFor="mfa_enabled" className="text-xs text-black">
                        Require multi-factor authentication (2FA)
                    </label>
                </div>
            </div>
        </div>,

        // Step 2: Personal Information & Address
        <div key={1} className="space-y-6">
            <div>
                <h2 className={sectionTitleClass}>Personal Information</h2>
                <p className={sectionPClass}>Name, contact details, and address for HR and emergency use.</p>
            </div>
            <div className={gridClass}>
                <div>
                    <label className={labelClass}>First name</label>
                    <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} className={inputClass}/>
                </div>
                <div>
                    <label className={labelClass}>Middle name</label>
                    <input type="text" name="middle_name" value={formData.middle_name} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>Last name</label>
                    <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} className={inputClass}/>
                </div>

                <div>
                    <label className={labelClass}>Preferred name (optional)</label>
                    <input type="text" name="preferred_name" value={formData.preferred_name} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Name shown in app"/>
                </div>
                <div>
                    <label className={labelClass}>Date of birth</label>
                    <input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>Gender (optional)</label>
                    <select name="gender" value={formData.gender} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}>
                        <option value="">Not specified</option>
                        <option>Female</option>
                        <option>Male</option>
                        <option>Non-binary</option>
                        <option>Prefer not to say</option>
                    </select>
                </div>

                <div className="md:col-span-3">
                    <label className={labelClass}>Mobile phone</label>
                    <input type="tel" name="mobile_phone" value={formData.mobile_phone} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="+1 (555) 000-0000"/>
                </div>

                <div className="md:col-span-3">
                    <label className={labelClass}>Street address</label>
                    <input type="text" name="street_address" value={formData.street_address} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Street, building, unit"/>
                </div>
                <div>
                    <label className={labelClass}>City</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>State / Region</label>
                    <input type="text" name="state" value={formData.state} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>ZIP / Postal code</label>
                    <input type="text" name="postal_code" value={formData.postal_code} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>Country</label>
                    <input type="text" name="country" value={formData.country} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="United States"/>
                </div>
                <div>
                    <label className={labelClass}>Government ID / National ID</label>
                    <input type="text" name="government_id" value={formData.government_id} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>Profile photo</label>
                    <input type="file" name="profile_photo" onChange={handleChange} 
                        // Note: The file input is controlled differently; its value remains null.
                        className="retro-btn w-full text-xs"
                    />
                </div>
            </div>
        </div>,

        // Step 3: Employment Details
        <div key={2} className="space-y-6">
            <div>
                <h2 className={sectionTitleClass}>Employment Details</h2>
                <p className={sectionPClass}>How this user appears in HR, scheduling, and payroll.</p>
            </div>
            <div className={gridClass}>
                <div>
                    <label className={labelClass}>Employee ID</label>
                    <input type="text" name="employee_id" value={formData.employee_id} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Auto or manual ID"/>
                </div>
                <div>
                    <label className={labelClass}>Job title</label>
                    <input type="text" name="job_title" value={formData.job_title} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Caregiver, Scheduler, RN, etc."/>
                </div>
                <div>
                    <label className={labelClass}>Department / Team</label>
                    <input type="text" name="department" value={formData.department} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Care Team, Billing, Admin"/>
                </div>

                <div>
                    <label className={labelClass}>Employment type</label>
                    <select name="employment_type" value={formData.employment_type} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}>
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Per diem</option>
                        <option>Contractor</option>
                        <option>Intern</option>
                    </select>
                </div>
                <div>
                    <label className={labelClass}>Work location</label>
                    <input type="text" name="work_location" value={formData.work_location} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Main Office, Branch B, Remote"/>
                </div>
                <div>
                    <label className={labelClass}>Employment status</label>
                    <select name="employment_status" value={formData.employment_status} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}>
                        <option>Onboarding</option>
                        <option>Active</option>
                        <option>On leave</option>
                        <option>Suspended</option>
                        <option>Terminated</option>
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Hire / Start date</label>
                    <input type="date" name="hire_date" value={formData.hire_date} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>Probation end date</label>
                    <input type="date" name="probation_end_date" value={formData.probation_end_date} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>
                <div>
                    <label className={labelClass}>End date (if known)</label>
                    <input type="date" name="end_date" value={formData.end_date} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                </div>

                <div className="md:col-span-3">
                    <label className={labelClass}>Supervisor / Manager</label>
                    <input type="text" name="supervisor" value={formData.supervisor} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Search / select manager name"/>
                </div>
            </div>
        </div>,

        // Step 4: Access & Roles / Schedule & Availability
        <div key={3} className="space-y-8">
            <section className="space-y-6">
                <div>
                    <h2 className={sectionTitleClass}>Access &amp; Roles</h2>
                    <p className={sectionPClass}>Control what this user can see and do inside the system.</p>
                </div>
                <div className={gridClass}>
                    <div>
                        <label className={labelClass}>Primary role</label>
                        <select name="primary_role" value={formData.primary_role} onChange={handleChange} className={inputClass}>
                            <option>Caregiver</option>
                            <option>Scheduler</option>
                            <option>Billing</option>
                            <option>Agency Admin</option>
                            <option>Super Admin</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className={labelClass}>Additional roles (comma separated)</label>
                        <input type="text" name="additional_roles" value={formData.additional_roles} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="e.g. Trainer, Reports Viewer"/>
                    </div>

                    <div className="md:col-span-3">
                        <label className={labelClass}>Access scope</label>
                        <select name="access_scope" value={formData.access_scope} onChange={handleChange} className={inputClass}>
                            <option>Assigned clients only</option>
                            <option>Single branch / location</option>
                            <option>All branches in this agency</option>
                            <option>All agencies (global)</option>
                        </select>
                    </div>
                    <div className="md:col-span-3 grid gap-3 md:grid-cols-3">
                        <label className="flex items-center gap-2 text-xs text-black">
                            <input type="checkbox" name="can_approve_timesheets" checked={formData.can_approve_timesheets} onChange={handleChange} className={checkboxClass}/>
                            Can approve timesheets
                        </label>
                        <label className="flex items-center gap-2 text-xs text-black">
                            <input type="checkbox" name="can_view_payroll" checked={formData.can_view_payroll} onChange={handleChange} className={checkboxClass}/>
                            Can view payroll amounts
                        </label>
                        <label className="flex items-center gap-2 text-xs text-black">
                            <input type="checkbox" name="can_manage_users" checked={formData.can_manage_users} onChange={handleChange} className={checkboxClass}/>
                            Can manage users &amp; roles
                        </label>
                    </div>
                </div>
            </section>
            
            <section className="space-y-6 pt-4 border-t border-slate-800">
                <div>
                    <h2 className={sectionTitleClass}>Schedule &amp; Availability</h2>
                    <p className={sectionPClass}>Default schedule used by the calendar and staffing engine.</p>
                </div>
                <div className={gridClass}>
                    <div>
                        <label className={labelClass}>Default work days</label>
                        <input type="text" name="work_days" value={formData.work_days} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Mon–Fri, Weekends, etc."/>
                    </div>
                    <div>
                        <label className={labelClass}>Default start time</label>
                        <input type="time" name="default_start_time" value={formData.default_start_time} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                    <div>
                        <label className={labelClass}>Default end time</label>
                        <input type="time" name="default_end_time" value={formData.default_end_time} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>

                    <div>
                        <label className={labelClass}>Preferred shift types</label>
                        <input type="text" name="preferred_shifts" value={formData.preferred_shifts} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="DAY, EVE, NOC"/>
                    </div>
                    <div>
                        <label className={labelClass}>Max hours per week</label>
                        <input type="number" name="max_hours_per_week" value={formData.max_hours_per_week} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="40"/>
                    </div>
                    <div>
                        <label className={labelClass}>Min hours per week (optional)</label>
                        <input type="number" name="min_hours_per_week" value={formData.min_hours_per_week} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>

                    <div className="flex items-center gap-2">
                        <input type="checkbox" name="overtime_allowed" checked={formData.overtime_allowed} onChange={handleChange} className={checkboxClass}/>
                        <span className="text-xs text-black">Overtime allowed</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="checkbox" name="willing_to_travel" checked={formData.willing_to_travel} onChange={handleChange} className={checkboxClass}/>
                        <span className="text-xs text-black">Willing to travel</span>
                    </div>
                </div>
            </section>
        </div>,
        
        // Step 5: Emergency Contact / Skills / Payroll / Notes
        <div key={4} className="space-y-8">
            <section className="space-y-6">
                <div>
                    <h2 className={sectionTitleClass}>Emergency Contact</h2>
                    <p className={sectionPClass}>Person to reach in case of incident during visits or at work.</p>
                </div>
                <div className={gridClass}>
                    <div>
                        <label className={labelClass}>Contact name</label>
                        <input type="text" name="emergency_name" value={formData.emergency_name} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                    <div>
                        <label className={labelClass}>Relationship</label>
                        <input type="text" name="emergency_relationship" value={formData.emergency_relationship} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                    <div>
                        <label className={labelClass}>Phone</label>
                        <input type="tel" name="emergency_phone" value={formData.emergency_phone} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                    <div className="md:col-span-3">
                        <label className={labelClass}>Email (optional)</label>
                        <input type="email" name="emergency_email" value={formData.emergency_email} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                </div>
            </section>

            <section className="space-y-6 pt-4 border-t border-slate-800">
                <div>
                    <h2 className={sectionTitleClass}>Skills, Licenses &amp; Certifications</h2>
                    <p className={sectionPClass}>Clinical or professional data used for client matching and compliance.</p>
                </div>
                <div className={gridClass}>
                    <div>
                        <label className={labelClass}>Professional license type</label>
                        <input type="text" name="license_type" value={formData.license_type} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="RN, LPN, CNA, HCA, etc."/>
                    </div>
                    <div>
                        <label className={labelClass}>License number</label>
                        <input type="text" name="license_number" value={formData.license_number} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                    <div>
                        <label className={labelClass}>License expiry date</label>
                        <input type="date" name="license_expiry" value={formData.license_expiry} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}/>
                    </div>
                    <div className="md:col-span-3">
                        <label className={labelClass}>Certifications (comma separated)</label>
                        <input type="text" name="certifications" value={formData.certifications} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="BLS, ACLS, CPR, Dementia training"/>
                    </div>
                    <div className="md:col-span-3">
                        <label className={labelClass}>Languages (with proficiency)</label>
                        <input type="text" name="languages" value={formData.languages} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="English (Fluent), Spanish (Intermediate)"/>
                    </div>
                </div>
            </section>

            <section className="space-y-6 pt-4 border-t border-slate-800">
                <div>
                    <h2 className={sectionTitleClass}>Payroll &amp; Compensation</h2>
                    <p className={sectionPClass}>Base details for pay rules. Sensitive – restrict access to HR and payroll roles.</p>
                </div>
                <div className={gridClass}>
                    <div>
                        <label className={labelClass}>Pay type</label>
                        <select name="pay_type" value={formData.pay_type} onChange={handleChange} className={inputClass}>
                            <option>Hourly</option>
                            <option>Salary</option>
                            <option>Per visit</option>
                            <option>Per task</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Base rate</label>
                        <input type="number" step="0.01" name="base_rate" value={formData.base_rate} onChange={handleChange} className={inputClass} placeholder="e.g. 24.50"/>
                    </div>
                    <div>
                        <label className={labelClass}>Currency</label>
                        <input type="text" name="currency" value={formData.currency} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="USD"/>
                    </div>
                    <div className="md:col-span-3">
                        <label className={labelClass}>Preferred payout method</label>
                        <select name="payout_method" value={formData.payout_method} onChange={handleChange} className={inputClass}>
                            <option>Direct deposit</option>
                            <option>Check</option>
                            <option>Wallet / in-app balance</option>
                        </select>
                    </div>
                    <div className="md:col-span-3">
                        <label className={labelClass}>Internal payroll notes (HR only)</label>
                        <textarea name="payroll_notes" rows="3" value={formData.payroll_notes} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')}></textarea>
                    </div>
                </div>
            </section>

            <section className="space-y-6 pt-4 border-t border-slate-800">
                <div>
                    <h2 className={sectionTitleClass}>Preferences &amp; Internal Notes</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <label className={labelClass}>Notification preferences</label>
                        <textarea name="notification_preferences" rows="3" value={formData.notification_preferences} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Email: schedule changes, Payroll: in-app only, etc."></textarea>
                    </div>
                    <div>
                        <label className={labelClass}>Tags / labels</label>
                        <input type="text" name="tags" value={formData.tags} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="High performer, On-call, Trainer"/>
                        <p className="mt-1 text-[11px] text-slate-500">
                            Used for filters and smart suggestions in scheduling.
                        </p>
                    </div>
                    <div className="md:col-span-2">
                        <label className={labelClass}>Internal notes (not visible to user)</label>
                        <textarea name="internal_notes" rows="4" value={formData.internal_notes} onChange={handleChange} className={inputClass.replace('brand-600', 'slate-600')} placeholder="Add context about hiring, expectations, restrictions, etc."></textarea>
                    </div>
                </div>
            </section>
        </div>
    ], [formData, handleChange, inputClass, checkboxClass, labelClass, gridClass, sectionTitleClass, sectionPClass]);

    return (
        <div className="p-4">
            <button
                onClick={() => setOpen(true)}
                className="px-4 py-2 border border-black bg-[#c0c0c0] font-bold">
                Open Create User Modal
            </button>

            <RetroMultiStepModal
                open={open}
                onClose={() => setOpen(false)}
                steps={steps}
                title="Create New User"
                onSave={handleSave}
                onSkip={handleSkip}>
                {stepContents}
            </RetroMultiStepModal>
        </div>
    );
}