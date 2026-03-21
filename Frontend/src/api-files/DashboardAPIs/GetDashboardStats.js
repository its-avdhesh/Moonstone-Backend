import axios from "axios";
import { API_URL, dashboardstats } from "../../NwConfig";

export default async function GetDashboardStats() {
    try{
        const url=API_URL+dashboardstats
        const res=await axios.get(url, {
            withCredentials: true
        })
        const resp=res.data
        return resp
    }
    catch(error){
        console.log("Dashboard Stats API - Error:", error.response?.status, error.message);
        return error
    }
}
