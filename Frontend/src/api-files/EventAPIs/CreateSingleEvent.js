import axios from "axios";
import { API_URL, addnewevent } from "../NwConfig";

export default async function CreateSingleEvent(eventData, imageFile) {
    try {
        const formData = new FormData();
        
        // Append event data
        Object.keys(eventData).forEach(key => {
            if (eventData[key] !== undefined && eventData[key] !== null) {
                formData.append(key, eventData[key]);
            }
        });
        
        // Append image if provided
        if (imageFile) {
            formData.append('image', imageFile);
        }
        
        const response = await axios.post(API_URL + addnewevent, formData, {
            withCredentials: true,
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        
        return response.data;
    } catch (error) {
        console.error("CreateSingleEvent API - Error:", error.response?.status, error.message);
        return error;
    }
}
