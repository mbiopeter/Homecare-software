import React, {useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet, useParams } from "react-router-dom";
import { PrimeReactProvider } from "primereact/api";

import LoginPage from "./auth/LoginPage";

import UpBar from "./components/UpBar";
import Home from "./pages/dashboard/Home";
import CareVision from "./pages/dashboard/careVision";
import NavBar from "./components/dashboard/NavBar";
import Footer from "./components/dashboard/Footer";
import Schedule from "./pages/dashboard/Schedule";
import Calls from "./pages/dashboard/Calls";
import Alerts from "./pages/dashboard/Alerts";
import Birthdays from "./pages/dashboard/Birthdays";
import Apply from "./pages/dashboard/Apply";
import TaskCalendar from "./pages/task/TaskCalendar";
import VisitCalendar from "./pages/visits/VisitCalendar";

import AxisCareSchedule from "./pages/scheduling/scheduling";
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
// import CareGiverCalendar from "./pages/careGiver/careGiverDetails/CareGiverCalendar";

import CareGiver from "./pages/careGiver/CareGiver";
import CareGiverProfile from "./pages/careGiver/careGiverDetails/CareGiverProfile";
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
import CaregiverForm from "./pages/careGiver/careGiverDetails/CaregiverForm";
import PayrollBilling from "./pages/payroll/PayrollBilling";
import ShedulingCalender from "./pages/scheduling/scheduling";
import Libraries from "./pages/libraries/Libraries";
import { userRolesAndPermissions } from "./Roles";
import Communication from "./pages/dashboard/Communication";
import ClientAlertPage from "./pages/clients/Alerts";
import { ItemsContext } from "./api/FetchContextApi";
import { color } from 'framer-motion';
import CircularProgress from '@mui/material/CircularProgress';
import ServicesPage from "./pages/service/ServicesPage";
import ClientServicesPage from "./pages/clients/ClientServicesPage";
import TestingComponents from "./pages/TestingComponents/TestingComponents";
import MapBoxApi from "./pages/TestingComponents/MapBox";

import { PrivacyOverlayProvider } from "./components/PrivacyOverlayProvider";
const NotFound = () => {
    return (
        <div className="w-full h-[80vh] flex items-center justify-center p-5">
            <img src={notFound} alt="Coming Soon" className="max-w-full h-auto" />
        </div>
    );
}

// Create a new component to conditionally render based on category
const ProfileRouter = () => {
  const { category } = useParams();
  
  return category === "caregiver" ? <CareGiverProfile /> : <ClientProfile />;
}

// Create a new component to conditionally render NoteLogs based on category
const NoteLogsRouter = () => {
  const { category } = useParams();
  
  return category === "caregiver" ? <CareGiverNoteLogs /> : <ClientNoteLogs />;
}

// Create a new component to conditionally render Schedule based on category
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
  const {loading } = useContext(ItemsContext);
  const [user,setUser] = useState();
  return (
    <PrivacyOverlayProvider>
      <PrimeReactProvider>
        <Router>
          <AppInitializer setUser={setUser} />
          <Routes>
            {/* Login Route (No UpBar) */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/mapbox" element={<MapBoxApi />} />
            <Route path="/apply-online" element={<MultiStepForm />} />
            <Route path="/admin/profile" element={<AdminProfile />} />

            {/* Wrap all routes requiring UpBar inside MainLayout */}
            <Route element={<MainLayout user={user !== undefined && user} />}>
              <Route path="/" element={<Home />} />

              {/* Clients related routes */}
              <Route path="/clients" element={<AllClients />} />
              <Route path="/" element={<ClientdLayout />}>
                {/* Updated route with conditional rendering */}
                <Route path="/:category/profile/:clientName/:clientId" element={<ProfileRouter />} />
                <Route path="/:category/calendar/:clientName/:clientId" element={<ClientCalendar />} />            
                
                {/* Updated route with conditional rendering for Schedule */}
                <Route path="/:category/shedule/:clientName/:clientId" element={<ScheduleRouter />} />
                <Route path="/:category/notes/:clientName/:clientId" element={<ClientCareNote />} /> 
                <Route path="/:category/visitcharts/:clientName/:clientId" element={<VisistCharts />} />
                <Route path="/:category/invoice/:clientName/:clientId" element={<Invoice />} />
                <Route path="/:category/transactions/:clientName/:clientId" element={<Transactions />} />
                <Route path="/:category/documents/:clientName/:clientId" element={<Documents />} />
                <Route path="/:category/tasks/:clientName/:clientId" element={<Task />} />
                <Route path="/:category/adl/:clientName/:clientId" element={<Adl />} />
                <Route path="/:category/alerts/:clientName/:clientId" element={<ClientAlertPage />} />
                <Route path="/:category/attachments/:clientName/:clientId" element={<Attachments />} />
                <Route path="/:category/customeFields/:clientName/:clientId" element={<CustomField />} />
                <Route path="/:category/reports/:clientName/:clientId" element={<Reports />} />
                <Route path="/:category/emr-chart/:clientName/:clientId" element={<EMRChart />} />
                <Route path="/:category/reports/monthly/:clientName/:clientId" element={<Reports />} />
                <Route path="/:category/reports/payroll/:clientName/:clientId" element={<Reports />} />
                <Route path="/:category/reports/missed/:clientName/:clientId" element={<Reports />} />
                <Route path="/:category/reports/patient/:clientName/:clientId" element={<Reports />} />
                <Route path="/:category/wallet/:clientName/:clientId" element={<Wallet />} />
                <Route path="/:category/healthcare/:clientName/:clientId" element={<Healthcare />} />
                <Route path="/:category/incidents/:clientName/:clientId" element={<Incidents />} />
                <Route path="/:category/attributes/:clientName/:clientId" element={<Attributes />} />
                <Route path="/:category/notes-list/:clientName/:clientId" element={<NotesList />} />
                <Route path="/:category/calendar/past-events" element={<ClientDeletedEventsCalendar />} />   
                <Route path="/:category/billing/:clientName/:clientId" element={<ClientBillingSection />} />
                <Route path="/:category/responsive-parties/:clientName/:clientId" element={<ResponsibleParties />} />
                <Route path="/:category/care-notes/:clientName/:clientId" element={<CareNotes />} />
                <Route path="/:category/certifications/:clientName/:clientId" element={<CaregiverCertifications />} />
                <Route path="/:category/payDetails/:clientName/:clientId" element={<CaregiverPayDetails />} />
                <Route path="/:category/availability/:clientName/:clientId" element={<CaregiverAvailability />} />
                <Route path="/:category/form/:clientName/:clientId" element={<CaregiverForm />} />
                <Route path="/:category/service/:clientName/:clientId" element={<ClientServicesPage />} />
              {/*   <Route path="/:category/my-axis/:clientName" element={<MyAxis />} /> */}

                {/* Updated route with conditional rendering for NoteLogs */}
                <Route path="/:category/notesLog/:clientName/:clientId" element={<NoteLogsRouter />} />

                <Route path="/:category/*" element={<NotFound />} />
              </Route>

              {/* CareGiver related routes */}
              {userRolesAndPermissions?.caregivers &&<Route path="/caregivers" element={<CareGiver page='caregivers'/>} /> } 


              {/* Other routes */}
              {userRolesAndPermissions?.clientsSchedule && <Route path="/scheduling" element={<ShedulingCalender />} />}
              <Route path="/scheduling/tasks" element={<TaskCalendar />} />
              <Route path="/scheduling/visits" element={<VisitCalendar />} />
              
              <Route path="/scheduling/calendar" element={<ClientCalendar />} />  
              {userRolesAndPermissions?.alerts &&<Route path="/alerts" element={<Alerts page='alerts'/>} /> } 
              <Route path="/calls" element={<Calls page='calls'/>} />  
              <Route path="/payroll" element={<PayrollPage />} />  
              <Route path="/billing" element={<PayRoll />} />  
              {userRolesAndPermissions?.payrollBilling && <Route path="/PayrollBilling" element={<PayrollBilling />} /> }
              <Route path="/billing/:id" element={<BillingPage />} />  
              <Route path="/massaging" element={<Message />} /> 
              {userRolesAndPermissions?.marketing && <Route path="/marketing" element={<Marketing />} /> }
              <Route path="/reports" element={<Reports />} />  
              <Route path="/telephony" element={<Telephony />} />
              <Route path="/help" element={<Help />} />
              <Route path="/claims" element={<Claims />} />
              <Route path="/Communication" element={<Communication />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/settings" element={<Libraries />} />
              <Route path="/testing" element={<TestingComponents />} />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </PrimeReactProvider>
    </PrivacyOverlayProvider>
  );
}

export default App;
