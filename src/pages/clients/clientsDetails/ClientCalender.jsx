import React, { useContext, useState, useEffect } from 'react';
import SchedulingCalender from '../../scheduling/scheduling';
import { useLocation } from 'react-router-dom';
import { VisitsContext } from '../../../api/FetchContextApi';

const ClientCalender = () => {
    const location = useLocation();
    const pathSegments = location.pathname.split('/');
    const secondSegment = pathSegments[1];
    const entityNameFromUrl = decodeURIComponent(pathSegments[3]);
    const firthSegment = pathSegments[4];

    const category = secondSegment;
    const clientId = firthSegment;
    const { initialVisits } = useContext(VisitsContext);

    const isClientView = category === 'allClients';
    const filterKey = isClientView ? 'clientId' : 'caregiverId';

    const [filteredVisits, setFilteredVisits] = useState([]);

    useEffect(() => {
        setFilteredVisits(
            initialVisits?.filter((visit) => visit[filterKey] === clientId)
        );
    }, [initialVisits, clientId, filterKey]);

    const decodedName = decodeURIComponent(entityNameFromUrl);
    const type = secondSegment === 'allClients' ? 'clients' : 'caregivers';

    return (
        <div className="max-h-[60vh]">
            <div className="max-h-[60vh]">
                {filteredVisits?.length === 0 ? (
                    <div className='w-full h-full flex items-center justify-center'>
                        <div className="p-4 text-gray-500">No Visit for {decodedName} </div>
                    </div>
                ) : (
                    <SchedulingCalender
                        type={type}
                        data={filteredVisits}
                        name={decodedName}
                    />
                )}
            </div>
        </div>
    );
};

export default ClientCalender;
