import React, {useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet, useParams } from "react-router-dom";
import { PrimeReactProvider } from "primereact/api";

import LoginPage from "./auth/LoginPage";

import UpBar from "./components/UpBar";
import Home from "./pages/dashboard/Home";
import Calls from "./pages/dashboard/Calls";
import Alerts from "./pages/dashboard/Alerts";
import TaskCalendar from "./pages/task/TaskCalendar";
import VisitCalendar from "./pages/visits/VisitCalendar";

import AllClients from "./pages/clients/AllClients";

import ClientCalendar from "./pages/clients/clientsDetails/ClientCalender";
import ClientProfile from "./pages/clients/clientsDetails/ClientProfile";
import ClientSchedule from "./pages/clients/clientsDetails/ClientSchedule";
import ClientCareNote from "./pages/clients/clientsDetails/ClientCareNote";
import ClientDeletedEventsCalendar from "./pages/clients/clientsDetails/ClientDeletedEventsCalendar";

import PayRoll from "./pages/payroll/PayRoll";
import Message from "./pages/messaging/Message";
import Marketing from "./pages/marketing/Marketing";
import Reports from "./pages/reports/Reports";
import Telephony from "./pages/telephony/Telephony";
import Help from "./pages/help/Help";
import Claims from "./pages/claims/Claims"
import notFound from './assets/notFound.jpg';

import VisistCharts from "./pages/clients/clientsDetails/VisitCharts";
import Invoice from "./pages/clients/clientsDetails/Invoice";
import Transactions from "./pages/clients/clientsDetails/Transactions";
import Adl from "./pages/clients/clientsDetails/Adl";
import Documents from "./pages/clients/clientsDetails/Documents";
import Task from "./pages/clients/clientsDetails/Task";
import Attachments from "./pages/clients/clientsDetails/Attachments";
import CustomField from "./pages/clients/clientsDetails/CustomeFieds";
import EMRChart from "./pages/clients/clientsDetails/EMRChart";
import ClientBillingSection from "./pages/clients/clientsDetails/Billing";
import ResponsibleParties from "./pages/clients/clientsDetails/ResponsibleParties";
import CareNotes from "./pages/clients/clientsDetails/CareNotes";
import ClientNoteLogs from "./pages/clients/clientsDetails/ClientNoteLogs";
import CareGiverNoteLogs from "./pages/careGiver/careGiverDetails/CareGiverNoteLogs";
import CareGiverSchedule from "./pages/careGiver/careGiverDetails/CareGiverSchedule";

import CareGiver from "./pages/careGiver/CareGiver";
import Wallet from "./pages/clients/clientsDetails/Wallet";
import Healthcare from "./pages/clients/Healthcare";
import Incidents from "./pages/clients/Incidents";
import Attributes from "./pages/clients/Attributes";
import NotesList from "./pages/clients/NotesList";
import AdminProfile from "./pages/adminProfile/AdminProfile";
import AppInitializer from "./auth/AppInitializer";
import MultiStepForm from "./pages/dashboard/form";
import BillingPage from "./pages/payroll/BillingPage";
import PayrollPage from "./pages/payroll/PayrollPage";
import ClientCaregiverDetailsUpBar from "./components/clients/ClientCaregiverDetailsUpBar";
import CaregiverCertifications from "./pages/careGiver/careGiverDetails/CaregiverCertifications";
import CaregiverPayDetails from "./pages/careGiver/careGiverDetails/CaregiverPayDetails";
import CaregiverAvailability from "./pages/careGiver/careGiverDetails/CaregiverAvailability";
import PayrollBilling from "./pages/payroll/PayrollBilling";
import ShedulingCalender from "./pages/scheduling/scheduling";
import Libraries from "./pages/libraries/Libraries";
import Communication from "./pages/dashboard/Communication";
import ClientAlertPage from "./pages/clients/Alerts";
import ServicesPage from "./pages/service/ServicesPage";
import ClientServicesPage from "./pages/clients/ClientServicesPage";
import { useUserRoles, VisitsContext } from './api/FetchContextApi';
import { PrivacyOverlayProvider } from "./components/PrivacyOverlayProvider";
import ClientForm from "./pages/clients/clientsDetails/clientForms/ClientForm";
import Settings from "./pages/settings/Settings";
import HrMain from "./pages/Hr/HrMain";
import CaregiverTimeline from "./pages/careGiver/careGiverDetails/CaregiverTimeline";
import MultiStepFormDemo from "./pages/TestingComponents/TestingComponents";
import CaregiverProfile from "./pages/careGiver/careGiverDetails/CareGiverProfile";
import ClientProfilePage from "./pages/clients/ClientprofilePage";
import ClientDocuments from "./pages/clients/components/profile/ClientDocuments";
import { PocADLs, TodaysADLs } from "./pages/clients/clientsDetails/pocComponents/Poc";
import NewClientForm from "./components/clients/ClientFormModal";

const ProtectedElement = ({ hasAccess, element }) => {
    return hasAccess ? element : <NotFound />;
};

const NotFound = () => {
    return (
        <div className="w-full h-[80vh] flex items-center justify-center p-5">
            <img src={notFound} alt="Page Not Found" className="max-w-full h-auto" />
        </div>
    );
}

// Router components (Unchanged)
const ProfileRouter = () => {
  const { category } = useParams();
  return category === "caregiver" ? <CaregiverProfile /> : <ClientProfilePage />;
}

const DocumentRouter = () => {
  const { category } = useParams();
  return category === "caregiver" ? <Documents /> : <ClientDocuments />;
}

const NoteLogsRouter = () => {
  const { category } = useParams();
  return category === "caregiver" ? <CareGiverNoteLogs /> : <ClientNoteLogs />;
}

const ScheduleRouter = () => {
  const { category } = useParams();
  return category === "caregiver" ? <CareGiverSchedule /> : <ClientSchedule />;
}

const MainLayout = ({user}) => (
  <div>
    <UpBar user={user}/>
    <Outlet />
  </div>
);

const ClientdLayout = () => (
  <div>
    <ClientCaregiverDetailsUpBar />
    <Outlet />
  </div>
);


function App() {
  const { fetchGlobalData,fetchVisits } = useContext(VisitsContext);
  const [user,setUser] = useState();
  const { hasRole } = useUserRoles(); 

  useEffect(() => {
    fetchVisits();
    fetchGlobalData();
  },[]);

  // --- Main Navigation Roles (Existing) ---
  const homeRoles =  hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist','Billing Specialist','IT Support']);
  const ClientsRoles =  hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist','Billing Specialist']);
  const CaregiverRoles =  hasRole(['Admin','Billing Specialist']); // Used for the main /caregivers page
  const ShedulingRoles =  hasRole(['Admin']);
  const CallsRoles =  hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist','Billing Specialist','IT Support']);
  const AlertsRoles =  hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist','Billing Specialist','IT Support']);
  const BillingRoles =  hasRole(['Admin','Billing Specialist']); // Used for the main /payroll and /billing pages

  // --- Client/Caregiver Detail Tab Roles (NEW) ---
  const clientCalendarRoles = hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist']);
  const clientScheduleRoles = hasRole(['Admin', 'Case Manager']);
  const clientCareNotesRoles = hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist']);
  const clientAlertsRoles = hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist', 'IT Support']);
  const clientResponsivePartiesRoles = hasRole(['Admin', 'Case Manager']);
  const clientBillingFinanceRoles = hasRole(['Admin', 'Billing Specialist']);
  const clientDocumentsRoles = hasRole(['Admin', 'Case Manager', 'IT Support']);
  const clientHealthcareRoles = hasRole(['Admin', 'Physician', 'Nurse', 'Therapist']);
  const clientIncidentsRoles = hasRole(['Admin', 'Case Manager']);
  const clientAdlRoles = hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist']);
  const clientServicesRoles = hasRole(['Admin', 'Case Manager']);
  const clientNoteLogsRoles = hasRole(['Admin', 'Case Manager', 'Physician', 'Nurse', 'Therapist']);
  
  const caregiverCalendarRoles = hasRole(['Admin', 'Case Manager']);
  const caregiverCertificationsRoles = hasRole(['Admin', 'Case Manager']);
  const caregiverAvailabilityRoles = hasRole(['Admin', 'Case Manager']);
  const caregiverPayDetailsRoles = hasRole(['Admin', 'Billing Specialist']);
  const caregiverDocumentsRoles = hasRole(['Admin', 'Case Manager', 'IT Support']);
  const caregiverFormRoles = hasRole(['Admin', 'Case Manager']);
  const caregiverReportRoles = hasRole(['Admin', 'Case Manager', 'Billing Specialist']);

  const [fastLoad, setFastLoad] = useState(localStorage.getItem('fastLoadRole') || true);

  const handleSetAdminAsDefault = () => {
      const LOCAL_STORAGE_KEY = 'userRolesPermissions';

      const defaultUser = [
          {
              id: 1,
              name: 'Admin',
              roles: ['Admin']
          }
      ];
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultUser));
      localStorage.setItem('fastLoadRole', false);
      setFastLoad(false);
  };

  const handleGiveAdminPrevellage = () => {
    localStorage.setItem('UserId', 1);
    localStorage.setItem('userRolesPermissions', [{"id":1,"name":"Admin","roles":["Admin"]}]);
  }
  
  useEffect(() => {
    handleGiveAdminPrevellage();
    if(fastLoad){
        handleSetAdminAsDefault();
    }
  },[])

  return (
    <PrivacyOverlayProvider>
      <PrimeReactProvider>
        <Router>
          <footer className="bg-gray-200 p-1 fixed w-full bottom-0 left-0 z-49 text-center text-xs text-gray-600 border-t border-gray-300">
              <div>ClockInCare • Copyright © 2025</div>
          </footer>
          {/* <AppInitializer setUser={setUser} /> */}
          <Routes>
            {/* Unprotected Routes (Login, Apply, etc.) */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/publicAccess/form/:token" element={<ClientForm />} />
            <Route path="/testing" element={<NewClientForm />} />
            <Route path="/apply-online" element={<MultiStepForm />} />
            
            <Route element={<MainLayout user={user !== undefined && user} />}>
              <Route path="/" element={<ProtectedElement hasAccess={homeRoles} element={<Home user={user}/>} />} />
              <Route path="/clients" element={<ProtectedElement hasAccess={ClientsRoles} element={<AllClients />} />} />
              <Route path="/admin/profile" element={<AdminProfile user={user} />} />
              {/* === Client/Caregiver Details Routes === */}
              <Route element={<ProtectedElement hasAccess={ClientsRoles || CaregiverRoles} element={<ClientdLayout />} />}>
                <Route path="/:category/profile/:clientName/:clientId" element={<ProfileRouter />} />
                
                {/* Client-Specific Tabs (most of these routes are client-centric and use generic Client/Caregiver placeholders) */}
                <Route path="/:category/calendar/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCalendarRoles || caregiverCalendarRoles} element={<ClientCalendar/>} />} />
                <Route path="/:category/shedule/:clientName/:clientId" element={<ProtectedElement hasAccess={clientScheduleRoles || caregiverCalendarRoles}  element={<ScheduleRouter />} />} />
                <Route path="/:category/care-notes/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCareNotesRoles} element={<CareNotes />} />} />
                <Route path="/:category/alerts/:clientName/:clientId" element={<ProtectedElement hasAccess={clientAlertsRoles} element={<ClientAlertPage />} />} />
                <Route path="/:category/responsive-parties/:clientName/:clientId" element={<ProtectedElement hasAccess={clientResponsivePartiesRoles} element={<ResponsibleParties />} />} />
                <Route path="/:category/billing/:clientName/:clientId" element={<ProtectedElement hasAccess={clientBillingFinanceRoles} element={<ClientBillingSection/>} />} />
                <Route path="/:category/wallet/:clientName/:clientId" element={<ProtectedElement hasAccess={clientBillingFinanceRoles} element={<Wallet/>} />} />
                <Route path="/:category/transactions/:clientName/:clientId" element={<ProtectedElement hasAccess={clientBillingFinanceRoles} element={<Transactions/>} />} />
                <Route path="/:category/documents/:clientName/:clientId" element={<ProtectedElement hasAccess={clientDocumentsRoles || caregiverDocumentsRoles} element={<DocumentRouter />} />} />
                <Route path="/:category/healthcare/:clientName/:clientId" element={<ProtectedElement hasAccess={clientHealthcareRoles} element={<Healthcare />} />} />
                <Route path="/:category/incidents/:clientName/:clientId" element={<ProtectedElement hasAccess={clientIncidentsRoles} element={<Incidents />} />} />
                <Route path="/:category/adl/:clientName/:clientId" element={<ProtectedElement hasAccess={clientAdlRoles} element={<TodaysADLs />} />} />
                <Route path="/:category/service/:clientName/:clientId" element={<ProtectedElement hasAccess={clientServicesRoles} element={<ClientServicesPage />} />} />
                <Route path="/:category/notesLog/:clientName/:clientId" element={<ProtectedElement hasAccess={clientNoteLogsRoles} element={<NoteLogsRouter />} />} />
                
                {/* Caregiver-Specific Tabs (These routes must use the caregiver-specific roles) */}
                <Route path="/:category/certifications/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverCertificationsRoles} element={<CaregiverCertifications />} />} />
                <Route path="/:category/payDetails/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverPayDetailsRoles} element={<CaregiverPayDetails />} />} />
                <Route path="/:category/availability/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverAvailabilityRoles} element={<CaregiverAvailability />} />} />
{/*                 <Route path="/:category/form/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverFormRoles} element={<ClientForm />} />} /> */}
                <Route path="/:category/form/:clientName/:clientId" element={<ClientForm />}/>
                
                {/* Reports and other miscellaneous routes (Use the most common roles) */}
                <Route path="/:category/reports/monthly/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverReportRoles} element={<Reports />} />} />
                <Route path="/:category/reports/payroll/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverReportRoles} element={<Reports />} />} />
                <Route path="/:category/reports/missed/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverReportRoles} element={<Reports />} />} />
                <Route path="/:category/reports/patient/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverReportRoles} element={<Reports />} />} />

                {/* Unnecessary/Unused or less common routes in the main nav structure */}
                <Route path="/:category/notes/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCareNotesRoles} element={<ClientCareNote />} />} />
                <Route path="/:category/profileI/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCareNotesRoles} element={<ClientProfile />} />} />



                <Route path="/:category/visitcharts/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCareNotesRoles} element={<VisistCharts />} />} />
                <Route path="/:category/invoice/:clientName/:clientId" element={<ProtectedElement hasAccess={clientBillingFinanceRoles} element={<Invoice/>} />} /> 
                <Route path="/:category/tasks/:clientName/:clientId" element={<ProtectedElement hasAccess={clientServicesRoles} element={<Task />} />} />
                <Route path="/:category/attachments/:clientName/:clientId" element={<ProtectedElement hasAccess={clientDocumentsRoles} element={<Attachments />} />} />
                <Route path="/:category/customeFields/:clientName/:clientId" element={<ProtectedElement hasAccess={clientDocumentsRoles} element={<CustomField />} />} />
                <Route path="/:category/emr-chart/:clientName/:clientId" element={<ProtectedElement hasAccess={clientHealthcareRoles} element={<EMRChart />} />} />
                <Route path="/:category/reports/:clientName/:clientId" element={<ProtectedElement hasAccess={caregiverReportRoles} element={<Reports />} />} />
                <Route path="/:category/attributes/:clientName/:clientId" element={<ProtectedElement hasAccess={clientServicesRoles} element={<Attributes />} />} />
                <Route path="/:category/notes-list/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCareNotesRoles} element={<NotesList />} />} />
                <Route path="/:category/calendar/past-events" element={<ProtectedElement hasAccess={clientCalendarRoles} element={<ClientDeletedEventsCalendar />} />} />   
                <Route path="/:category/timeline/:clientName/:clientId" element={<ProtectedElement hasAccess={clientCalendarRoles} element={<CaregiverTimeline />} />} />   
                <Route path="/:category/*" element={<NotFound />} />
              </Route>

              {/* === Main App Routes (Existing) === */}
              <Route path="/caregivers" element={<ProtectedElement hasAccess={CaregiverRoles} element={<CareGiver page='caregivers'/>} />} />
              <Route path="/scheduling" element={<ProtectedElement hasAccess={ShedulingRoles} element={<ShedulingCalender />} />} />
              <Route path="/scheduling/tasks" element={<ProtectedElement hasAccess={ShedulingRoles} element={<TaskCalendar />} />} />
              <Route path="/scheduling/visits" element={<ProtectedElement hasAccess={ShedulingRoles} element={<VisitCalendar />} />} />
              <Route path="/scheduling/calendar" element={<ProtectedElement hasAccess={ShedulingRoles} element={<ClientCalendar />} />} />  
              <Route path="/alerts" element={<ProtectedElement hasAccess={AlertsRoles} element={<Alerts page='alerts'/>} />} /> 
              <Route path="/calls" element={<ProtectedElement hasAccess={CallsRoles} element={<Calls page='calls'/>} />} />  
              <Route path="/telephony" element={<ProtectedElement hasAccess={CallsRoles} element={<Telephony />} />} />
              <Route path="/payroll" element={<ProtectedElement hasAccess={BillingRoles} element={<PayrollPage />} />} />  
              <Route path="/billing" element={<ProtectedElement hasAccess={BillingRoles} element={<PayRoll />} />} />  
              <Route path="/PayrollBilling" element={<ProtectedElement hasAccess={BillingRoles} element={<PayrollBilling />} />} />
              <Route path="/admin" element={<ProtectedElement hasAccess={BillingRoles} element={<HrMain user={user}/>} />} />
              <Route path="/billing/:id" element={<ProtectedElement hasAccess={BillingRoles} element={<ClientBillingSection />} />} />  
              <Route path="/massaging" element={<ProtectedElement hasAccess={homeRoles} element={<Message />} />} /> 
              <Route path="/marketing" element={<ProtectedElement hasAccess={homeRoles} element={<Marketing />} />} /> 
              <Route path="/reports" element={<ProtectedElement hasAccess={homeRoles} element={<Reports />} />} />  
              <Route path="/help" element={<ProtectedElement hasAccess={homeRoles} element={<Help />} />} />
              <Route path="/claims" element={<ProtectedElement hasAccess={BillingRoles} element={<Claims />} />} />
              <Route path="/Communication" element={<ProtectedElement hasAccess={homeRoles} element={<Communication />} />} />
              <Route path="/services" element={<ProtectedElement hasAccess={homeRoles} element={<ServicesPage />} />} />
              <Route path="/settings" element={<ProtectedElement hasAccess={homeRoles} element={<Settings />} />} />
              <Route path="/Libraries" element={<ProtectedElement hasAccess={homeRoles} element={<Libraries />} />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </PrimeReactProvider>
    </PrivacyOverlayProvider>
  );
}

export default App;