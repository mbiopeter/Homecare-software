import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import DataTable from '../../components/Table';
import NewAttributeCardPop from '../../pages/clients/clientsDetails/popUps/NewAttributeCardPop';

const TextArea = ({text}) => {
    return(
        <textarea id="message" name="message" rows="2" className="w-full min-w-[200px] p-4 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 leading-relaxed transition duration-200 ease-in-out" placeholder="Enter your message...">{text}</textarea>
    )
}

const Attributes = () => {
    const [isNewAttributeCardOpen, setIsNewAttributeCardOpen] = useState(false);

    const columns = [
        { Header: 'Custom Patient Attributes', accessor: 'customAttributes' },
        { Header: 'Lifestyle & Hobbies', accessor: 'lifestyleHobbies' },
        { Header: 'Care Preferences', accessor: 'carePreferences' },
        { Header: 'Preferred Meal Types', accessor: 'preferredMeals' },
        { Header: 'Exercise Routine', accessor: 'exerciseRoutine' },
        { Header: 'Allergy Information', accessor: 'allergyInfo' },
        { Header: 'Action', accessor: 'save' }
    ];

    const rows = [
        { 
            id: 1, 
            date: '2025-04-01',
            customAttributes: <TextArea text='Diabetic, Requires soft food'/>, 
            lifestyleHobbies: <TextArea text='Loves gardening and painting'/>, 
            carePreferences: <TextArea text='Prefers morning care routines'/>, 
            preferredMeals: <TextArea text='Vegetarian, high-protein diet'/>, 
            exerciseRoutine: <TextArea text='Daily stretching and light walking'/>, 
            allergyInfo: <TextArea text='Allergic to shellfish and peanuts' />
        },
        { 
            id: 2, 
            date: '2025-04-02',
            customAttributes: <TextArea text='Mild cognitive impairment'/>, 
            lifestyleHobbies: <TextArea text='Enjoys music and puzzles'/>, 
            carePreferences: <TextArea text='Likes consistent caregivers'/>, 
            preferredMeals: <TextArea text='Low-sodium diet, prefers warm meals'/>, 
            exerciseRoutine: <TextArea text='Chair yoga and short walks'/>, 
            allergyInfo: <TextArea text='No known allergies' />
        },
        { 
            id: 3, 
            date: '2025-04-03',
            customAttributes: <TextArea text='Uses wheelchair, limited mobility'/>, 
            lifestyleHobbies: <TextArea text='Likes reading and listening to audiobooks'/>, 
            carePreferences: <TextArea text='Needs assistance with dressing'/>, 
            preferredMeals: <TextArea text='Soft diet, prefers fruit snacks'/>, 
            exerciseRoutine: <TextArea text='Upper body stretches, physical therapy'/>, 
            allergyInfo: <TextArea text='Allergic to dairy' />
        },
        { 
            id: 4, 
            date: '2025-04-04',
            customAttributes: <TextArea text='Has pacemaker, heart condition'/>, 
            lifestyleHobbies: <TextArea text='Enjoys board games and TV shows'/>, 
            carePreferences: <TextArea text='Prefers quiet environment'/>, 
            preferredMeals: <TextArea text='Heart-healthy diet, no red meat'/>, 
            exerciseRoutine: <TextArea text='Slow walks with assistance'/>, 
            allergyInfo: <TextArea text='Allergic to dust and pollen' />
        },
        { 
            id: 5, 
            date: '2025-04-05',
            customAttributes: <TextArea text='Mild arthritis, prefers warm climates'/>, 
            lifestyleHobbies: <TextArea text='Likes knitting and birdwatching'/>, 
            carePreferences: <TextArea text='Needs assistance with bathing'/>, 
            preferredMeals: <TextArea text='Prefers soups and warm beverages'/>, 
            exerciseRoutine: <TextArea text='Joint-friendly exercises, swimming'/>, 
            allergyInfo: <TextArea text='Allergic to citrus fruits' />
        }
    ];

    const [data, setData] = useState(rows);

    const handleOpenNewAttributeCard = () => {
        setIsNewAttributeCardOpen(true);
    };

    const handleCloseNewAttributeCard = () => {
        setIsNewAttributeCardOpen(false);
    };

    const handleSaveNewAttribute = (newAttributeData) => {
        // Add new attribute to the list with TextArea components
        const newAttribute = {
            id: data.length + 1,
            customAttributes: <TextArea text={newAttributeData.customAttributes} />,
            lifestyleHobbies: <TextArea text={newAttributeData.lifestyleHobbies} />,
            carePreferences: <TextArea text={newAttributeData.carePreferences} />,
            preferredMeals: <TextArea text={newAttributeData.preferredMeals} />,
            exerciseRoutine: <TextArea text={newAttributeData.exerciseRoutine} />,
            allergyInfo: <TextArea text={newAttributeData.allergyInfo} />
        };
        setData([...data, newAttribute]);
        setIsNewAttributeCardOpen(false);
        toast.success("New attribute added successfully!");
    };

    const handleOnSave = (id) => {
        toast.success("Item saved successfully!")
    }
    
    const hadleOnDelete = (id) => {
        const updatedData = data.filter(item => item.id !== id);
        setData(updatedData);
        toast.success("Item deleted successfully!")
    }

    return (
        <div className={`overflow-auto h-[70vh] w-full mt-5 overflow-y-auto px-[30px] py-[10px] shadow-2xl border-[1px] border-[#ddd] rounded-[10px]`}>
            <ToastContainer />
            <DataTable 
                columns={columns} 
                data={data} 
                pageName={'ATTRIBUTES FORM'} 
                handleOnSave={handleOnSave} 
                hadleOnDelete={hadleOnDelete}
                handleNew={handleOpenNewAttributeCard} // Added handleNew prop to match AllClients
            />
            
            {/* New Attribute Card Popup - Similar to AllClients popup */}
            {isNewAttributeCardOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    <div className="fixed inset-0 bg-transparent backdrop-blur-xsm backdrop-brightness-30" onClick={handleCloseNewAttributeCard}></div>
                    <div className="relative bg-white rounded-lg shadow-lg w-[500px] max-h-[90vh] overflow-y-auto z-[10000]">
                        <NewAttributeCardPop 
                            onClose={handleCloseNewAttributeCard} 
                            onSave={handleSaveNewAttribute} 
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Attributes