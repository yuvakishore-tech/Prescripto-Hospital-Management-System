
import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const AdminContext = createContext();

const AdminContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [aToken, setAToken] = useState(
        localStorage.getItem('aToken') ? localStorage.getItem('aToken') : ''
    );

    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [medicines, setMedicines] = useState([]);
    const [dashData, setDashData] = useState(false);

    // Get all doctors
    const getAllDoctors = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/admin/all-doctors',
                { headers: { aToken } }
            );

            if (data.success) {
                setDoctors(data.doctors);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // Change doctor availability
    const changeAvailability = async (docId) => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/admin/change-availability',
                { docId },
                { headers: { aToken } }
            );

            if (data.success) {
                toast.success(data.message);
                getAllDoctors();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    // Get all appointments
    const getAllAppointments = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/admin/appointments',
                { headers: { aToken } }
            );

            if (data.success) {
                setAppointments(data.appointments.reverse());
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
            console.log(error);
        }
    };

    // Cancel appointment
    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/admin/cancel-appointment',
                { appointmentId },
                { headers: { aToken } }
            );

            if (data.success) {
                toast.success(data.message);
                getAllAppointments();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
            console.log(error);
        }
    };

    // Get dashboard data
    const getDashData = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/admin/dashboard',
                { headers: { aToken } }
            );

            if (data.success) {
                setDashData(data.dashData);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    // Get all medicines
    const getAllMedicines = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/medicine/list',
                { headers: { aToken } }
            );

            if (data.success) {
                setMedicines(data.medicines);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // Add medicine
    const addMedicine = async (medicineData) => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/medicine/add',
                medicineData,
                { headers: { aToken } }
            );

            if (data.success) {
                toast.success(data.message);
                await getAllMedicines();
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error.message);
            return false;
        }
    };

    // Update medicine
    const updateMedicine = async (medicineData) => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/medicine/update',
                medicineData,
                { headers: { aToken } }
            );

            if (data.success) {
                toast.success(data.message);
                await getAllMedicines();
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error.message);
            return false;
        }
    };

    // Delete medicine
    const deleteMedicine = async (medicineId) => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/medicine/delete',
                { medicineId },
                { headers: { aToken } }
            );

            if (data.success) {
                toast.success(data.message);
                await getAllMedicines();
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error.message);
            return false;
        }
    };

    // Context values
    const value = {
        aToken, setAToken,
        doctors,
        getAllDoctors,
        changeAvailability,
        appointments,
        getAllAppointments,
        getDashData,
        cancelAppointment,
        dashData,
        medicines,
        getAllMedicines,
        addMedicine,
        updateMedicine,
        deleteMedicine
    };

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    );
};

export default AdminContextProvider;
