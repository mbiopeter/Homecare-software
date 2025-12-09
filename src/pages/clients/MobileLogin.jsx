import React, { useEffect, useState } from "react";
import axios from "axios";
import { Copy } from 'lucide-react';
import { ToastModal } from "../../components/ToastModal";

const CaregiverAppLogin = ({ caregiverId, selectedEntity }) => {
    const [caregiverProfile, setCaregiverProfile] = useState(selectedEntity || null);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [requireReset, setRequireReset] = useState(true);
    const [sendInvite, setSendInvite] = useState(true);
    const [appAccessEnabled, setAppAccessEnabled] = useState(false);
    const [mfaRequired, setMfaRequired] = useState(true);
    const [unsavedChanges, setUnsavedChanges] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState("—");

    const[showPopUp, setShowPopUp] = useState(false);
    const[popUpTitle, setPopUpTitle] = useState('');
    const[popUpMessage, setPopUpMessage] = useState('');
    const[saving, setSaving ] = useState(false);
    const[revoking, setRevoking ] = useState(false);

    useEffect(() => {
        if (caregiverProfile) {
            const cg = caregiverProfile.user;
            setAppAccessEnabled(cg?.enabled || false);
            setPassword(cg?.password);
            setUsername(cg?.userName || "");
            setMfaRequired(cg?.mfaEnabled ?? true);
            return;
        }

        const fetchCaregiver = async () => {
            try {
                const reqBody = new URLSearchParams();
                reqBody.append(
                    "fql",
                    `Caregiver(caregiverId[FILTER(${caregiverId})],organization{name,admin{name,role}},caregiver{id,firstName,lastName,status,phone,role,appLogin{enabled,username,lastLogin,locked,mfaRequired}})`
                );

                const res = await axios.post("https://api.clockincare.com/FQL", reqBody.toString(), {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                });

                const profile = res.data?.[0] || null;
                if (!profile) return;

                setCaregiverProfile(profile);
                const cg = profile.caregiver;
                setAppAccessEnabled(cg?.appLogin?.enabled || false);
                setUsername(cg?.appLogin?.username || "");
                setMfaRequired(cg?.appLogin?.mfaRequired ?? true);
            } catch (err) {
                console.error("Failed to fetch caregiver profile:", err);
            }
        };
        fetchCaregiver();
    }, [caregiverId, caregiverProfile]);

    const generatePassword = () => {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@$%&?";
        let pwd = "";
        for (let i = 0; i < 14; i++) {
            pwd += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setPassword(pwd);
        evaluateStrength(pwd);
        setUnsavedChanges(true);
    };

    const evaluateStrength = (pwd) => {
        if (!pwd) return setPasswordStrength("—");
        let score = 0;
        if (pwd.length >= 10) score++;
        if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;
        if (score <= 1) setPasswordStrength("Weak");
        else if (score === 2) setPasswordStrength("Fair");
        else if (score === 3) setPasswordStrength("Good");
        else setPasswordStrength("Strong");
    };

    const copyPassword = async () => {
        if (!password) return;
        try {
            await navigator.clipboard.writeText(password);
            setShowPopUp(true);
            setPopUpTitle("Password");
            setPopUpMessage("password copied successfully.");
        } catch {
            setShowPopUp(true);
            setPopUpTitle("Password");
            setPopUpMessage("Error copying password");
        }
    };

    const revokeAccess = async () => {
        setRevoking(true);
        try{
            const userId = caregiverProfile?.user?.userId;
            if (!userId) throw new Error("User ID not found.");
            const response = await axios.patch(`https://api.clockincare.com/User/${userId}`, {enabled:false}, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            if(response){
                setAppAccessEnabled(false);
                setShowPopUp(true);
                setPopUpTitle("Access");
                setPopUpMessage("Access revorked succssfully");
            }
        }catch(error){
                setShowPopUp(true);
                setPopUpTitle("Access");
                setPopUpMessage("Access revorked succssfully");
        } finally{
            setRevoking(false);
        }
    };

    const saveChanges = async () => {
        setSaving(true)
        try {
            const userId = caregiverProfile?.user?.userId;
            if (!userId) throw new Error("User ID not found.");

            const payload = {
                userName: username,
                password: password,
                mfaEnabled: mfaRequired,
            };

            await axios.patch(`https://api.clockincare.com/User/${userId}`, payload, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            });
            setUnsavedChanges(false);
                setShowPopUp(true);
                setPopUpTitle("Changes");
                setPopUpMessage("Changes saved succssfully");
        } catch (err) {
            console.error(err);
                setShowPopUp(true);
                setPopUpTitle("Changes");
                setPopUpMessage("Changes saved succssfully");
        } finally{
            setSaving(false);
        }
    };

    if (!caregiverProfile) return <div>No caregiver data available.</div>;

    const cg = caregiverProfile.user || {};
    const appLogin = caregiverProfile.user;

    return (
        <>
            {showPopUp &&<ToastModal
                title={popUpTitle}
                message={popUpMessage}
                onClose={() => setShowPopUp(false)}/>}
            <div className="antialiased flex flex-col gap-4">
                {/* App Credentials */}
                <div className="bg-white border  space-y-2">
                    <div className="flex items-center p-2 background-color border-b justify-between">
                        <h3 className="text-[11px] font-semibold text-legacy-header uppercase tracking-wide">
                            Mobile App Login Credentials
                        </h3>
                        <div className="flex items-center gap-2">
                            {appAccessEnabled && (
                                <>
                                    <button onClick={saveChanges} className="retro-btn">{saving ? 'Saving..': 'Save Changes'}</button>
                                    <button onClick={revokeAccess} type="button" className="retro-btn text-[10px] bg-red-700">{revoking ? 'Revoking...': 'Revoke App Access'}</button>
                                </>
                            )}
                            <label className="inline-flex items-center gap-2 text-[10px]">
                                <span className="text-legacy-muted font-semibold uppercase">Enable App Access</span>
                                <input
                                    type="checkbox"
                                    checked={appAccessEnabled}
                                    onChange={() => { setAppAccessEnabled(!appAccessEnabled); setUnsavedChanges(true); }}
                                    className="settings-input rounded "
                                />
                            </label>                        
                        </div>

                    </div>

                    {appAccessEnabled && (
                        <div className="space-y-3 p-2">
                            <div className="grid gap-3 md:grid-cols-2">
                                <div>
                                    <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-1">Username</label>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => { setUsername(e.target.value); setUnsavedChanges(true); }}
                                        className="retro-input w-full"
                                        placeholder="ana.garcia@brightnest-homecare.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] text-legacy-muted uppercase font-semibold mb-1">Password</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={password}
                                            onChange={(e) => { setPassword(e.target.value); evaluateStrength(e.target.value); setUnsavedChanges(true); }}
                                            className="retro-input w-full"
                                            placeholder="Click Generate to create secure password"/>
                                            <button type="button" onClick={generatePassword} className="retro-btn text-[9px]">
                                                Generate
                                            </button>
                                            <Copy onClick={copyPassword} className="text-legacy-accent hover:underline" />
                                    </div>
                                    <div className="flex flex-row gap-1 items-center justify-between text-[10px]">
                                        <div className="text-legacy-muted">Strength: <span className={`font-semibold ${passwordStrength === 'Strong' ? 'text-green-600':passwordStrength === 'Fair'? 'text-amber-400' :passwordStrength === 'Weak' ? 'text-red-600':'text-black'}`}>{passwordStrength}</span></div>
                                        
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-3 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" checked={requireReset} onChange={() => { setRequireReset(!requireReset); setUnsavedChanges(true); }} className="settings-input rounded border-legacy-border"/>
                                        <span>Require caregiver to set a new password on first login</span>
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" checked={sendInvite} onChange={() => { setSendInvite(!sendInvite); setUnsavedChanges(true); }} className="settings-input rounded border-legacy-border"/>
                                        <span>Send app invite email / SMS after saving credentials</span>
                                    </label>
                                </div>
                            </div>

                        </div>
                    )}
                </div>

                {/* Security Summary */}
                <div className="bg-white border  space-y-2">
                    <h3 className="text-[11px] font-semibold text-legacy-header p-2 border-b back-color text-white uppercase tracking-wide">Security Summary</h3>

                    <div className="grid gap-2 md:grid-cols-2 p-2">
                        <div className="border border-legacy-border p-2 text-[10px]">
                            <div className="text-legacy-muted uppercase font-semibold">Last Login (app)</div>
                            <div id="sec-last-login" className="mt-0.5 text-legacy-header font-semibold">
                                {appLogin.lastLogin ? new Date(appLogin.lastLogin).toLocaleString() : "Never"}
                            </div>
                            <div id="sec-last-login-note" className="mt-0.5 text-legacy-muted">Most recent login activity</div>
                        </div>
                        <div className="border border-legacy-border p-2 text-[10px]">
                            <div className="text-legacy-muted uppercase font-semibold">Login Status</div>
                            <div id="sec-login-status" className="mt-0.5 text-legacy-header font-semibold">
                                {appLogin.enabled ? "Enabled" : "Disabled"}
                            </div>
                            <div id="sec-login-status-note" className="mt-0.5 text-legacy-muted">App access for this caregiver</div>
                        </div>
                    </div>

                    <div className="border m-2 border-legacy-border p-2 text-[10px] space-y-2">
                        <div className="text-legacy-muted uppercase font-semibold">Multi-factor & Device Access</div>
                        <label className="flex items-center gap-2">
                            <input
                                id="sec-mfa-required"
                                type="checkbox"
                                className="settings-input rounded border-legacy-border"
                                checked={mfaRequired}
                                onChange={() => { setMfaRequired(!mfaRequired); setUnsavedChanges(true); }}
                            />
                            <span>Require SMS verification on new devices</span>
                        </label>
                        <div className="text-legacy-muted text-[10px]">
                            For now, MFA is optional per caregiver. In a later phase, agency-level policies can enforce MFA.
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CaregiverAppLogin;
