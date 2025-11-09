import { addressInfoData } from "./AddressInfo";
import { vitalsFormData } from "./ClientVitals";
import { documentData } from "./Documents";
import { healthOverviewData } from "./HealthOverview";
import { responsiblePartiesData } from "./ResponsibleParties";

export const clientReqbody = async () => {
    console.log('addressInfoData:', JSON.stringify(addressInfoData, null, 4));
    console.log('ResponsibleParties:', JSON.stringify(responsiblePartiesData, null, 4));
    console.log('healthOverviewData:', JSON.stringify(healthOverviewData, null, 4));
    console.log('vitalsFormData:', JSON.stringify(vitalsFormData, null, 4));
    console.log('documentData:', JSON.stringify(documentData, null, 4));
} 