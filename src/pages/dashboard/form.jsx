import { useState } from "react";
import logo from '../../assets/Clockincare.png';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import GroupIcon from '@mui/icons-material/Group';
import HelpIcon from '@mui/icons-material/Help';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LockIcon from '@mui/icons-material/Lock';
import { Authorization, Careers, Education, Employment, LoginComponent, MyAccount, NewJob, PersonalInformation, ProfessionalReferences, Questions, TaxCreditQuestionnare } from "./formPages/FormPages";


const navLinks = [
    {
        name: 'Personal information',
        icon: <PersonIcon className="text-gray-700" />
    },
    {
        name: 'Education',
        icon: <SchoolIcon className="text-gray-700" />
    },
    {
        name: 'Employment',
        icon: <WorkIcon className="text-gray-700" />
    },
    {
        name: 'Proffesional References',
        icon: <GroupIcon className="text-gray-700" />
    },
    {
        name: 'Questions',
        icon: <HelpIcon className="text-gray-700" />
    },
    {
        name: 'Tax Credit Questionnare',
        icon: <ReceiptLongIcon className="text-gray-700" />
    },
    {
        name: 'Authorization',
        icon: <LockIcon className="text-gray-700" />
    }
];
const MultiStepForm = () => {

    const [login, setLogin] = useState(false);//log in status
    const [active, setActive] = useState('Main');
    const [username, setUsername] = useState('Peter');
    const [job, setJob] = useState({});

    const RenderPages = () => {
        return (
            active === 'Personal information' ? <PersonalInformation /> :
            active === 'Education' ? <Education /> :
            active === 'Employment' ? <Employment /> :
            active === 'Proffesional References' ? <ProfessionalReferences /> :
            active === 'Questions' ? <Questions quiz={job.applicationQuestions || []} /> :
            active === 'Tax Credit Questionnare' ? <TaxCreditQuestionnare /> :
            active === 'Authorization' ? <Authorization /> :
            active === 'My Account' ? <MyAccount /> :
            active === 'Careers' ? <Careers setJob={setJob} setActive={setActive} login={login} /> :
            active === 'NewJob' ? <NewJob /> :
            null
        );
    };

    const shouldShowQuestions = Array.isArray(job.applicationQuestions) && job.applicationQuestions.length > 0;

    const filteredNavLinks = navLinks.filter(link => {
        if (link.name === 'Questions' && !shouldShowQuestions) {
            return false;
        }
        return true;
    });

    const handleLogin = () => {
        if(!login){
            setActive('Login');
            
        }
        else{
            setActive('Main');
            setLogin(false);  
        }
    }

    const handleNavigateMain = () => {
        if(!login){
            setActive('Main');
        }
    }

    return (
        <div className="flex flex-col w-full">
            {/* Top navigation bar */}
            <div className="w-full h-[13vh] bg-white sticky top-0 left-0 flex justify-between shadow-lg items-center px-4">
                <div className="flex flex-row gap-3 items-center">
                    <img src={logo} className="w-[70px]" />
                    {!login &&<span onClick={handleNavigateMain} className="capitalize cursor-pointer text-[18px] font-bold text-gray-700">ClockInCare Job Portal</span>}
                    {login &&<span className="capitalize text-[18px] font-bold text-gray-700">Welcome, {username}!</span>}
                </div>
                <div className="flex flex-row gap-3 items-center">
                    {login &&<span onClick={() => setActive('Careers')} className="capitalize text-[16px] font-semibold cursor-pointer text-gray-700">Careers</span>}
                    {login &&<span onClick={() => setActive('My Account')} className="capitalize text-[16px] font-semibold cursor-pointer text-gray-700">My account</span>}
                    <span onClick={handleLogin} className="capitalize text-[16px] font-semibold cursor-pointer text-gray-700">{login  ? 'sign out': 'Sign In'}</span>
                </div>
            </div>

            {/* Main page layout */}
            <div className={`w-full h-[77vh] ${login && 'grid grid-cols-[1fr_3.5fr]'} gap-6`}>
                {/* Sidebar */}
                {login && (
                    <div className="h-full border-r flex flex-col gap-2 border-r-gray-200 shadow-md">
                        <div className="p-4 shadow-sm border-b border-b-gray-200">
                            <span className="font-bold text-gray-700 text-[17px] capitalize">{job.title || 'No Job selected'}</span>
                        </div>
                        <div className="flex flex-col w-full">
                            {filteredNavLinks.map((item, index) => (
                                <div key={index} onClick={() => setActive(item.name)} className={`${active === item.name && 'border-2 border-r-4 border-[#3B5998]'} p-4 flex rounded-sm flex-row items-center gap-3`}>
                                    {item.icon}
                                    <span className={`${active === item.name ? 'text-[#3B5998]' : 'text-gray-700'} capitalize text-[16px] font-semibold cursor-pointer `}>{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {/* Content area */}
                {login &&<div className="h-full border-l p-4 overflow-auto border-l-gray-200 shadow-md">
                    {RenderPages()}
                </div>}
                {/*Main Page*/}

                {!login && active === 'Main' && <div className="p-4"> 
                    <Careers Careers setJob={setJob} setActive={setActive} login={login}/> 
                </div>}
                {!login && active === 'Login' &&<div className="p-4 flex items-center justify-center"> 
                    <LoginComponent setActive={setActive} setLogin={setLogin} />
                </div>}
            </div>

            {/* Bottom bar */}
            {login && (
                <div className="h-[10vh] flex flex-row items-center justify-end px-4 shadow-lg border border-gray-300">
                    <div className="flex flex-row gap-3">
                        <button className="py-1 px-4 border-2 text-[#3B5998] border-[#3B5998] rounded-sm text-[14px] font-bold cursor-pointer">Save and Exit</button>
                        <button className="py-1 px-4 text-white bg-[#3B5998] rounded-sm text-[14px] font-bold cursor-pointer">Save</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MultiStepForm;

