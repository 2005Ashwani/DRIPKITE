import { useNavigate } from "react-router-dom";

export default function CustomerAdminDashboard() {
     const navigate = useNavigate();
    return(
        <div className="bg-white text-gray-500">Admin DashBoard
        <div>
            <button 
            onClick={()=>navigate("/addClothDetail")}
            className="bg-gray-200 p-2">Add Cloth of tailer</button>
        </div>
        </div>
    )
    
}