// import React, {useContext, useEffect, useState} from "react";
// import {FinContext} from "../context/FinContext.jsx";
// import axios from "axios";
//
// const Settings = () => {
//     const [user, setUser] = useState({
//         name: "Abhishek Kadu",
//         email: "abhishek@example.com",
//         phone: "9876543210",
//         address: "Pune, India",
//     });
//
//     const {token, getCurrentUser, currentUser, setCurrentUser, currentEmail, setCurrentEmail} = useContext(FinContext)
//
//     const [message, setMessage] = useState("");
//
//     const handleChange = (e) => {
//         setCurrentUser(e.target.value);
//     };
//
//     const handleSave = () => {
//         setMessage("Settings saved successfully!");
//         setTimeout(() => setMessage(""), 3000);
//     };
//
//     useEffect(() => {
//         getCurrentUser()
//     }, [token])
//
//
//     return (
//         <div className="!min-h-screen !bg-[#080f26] !flex !items-center !justify-center !p-6">
//             <div className="!w-full !max-w-2xl !bg-[#101936] !border !border-[#343b4f] !shadow-2xl !p-10 !rounded-2xl">
//                 <h2 className="!text-3xl !font-extrabold !text-white !text-center !mb-8">Settings</h2>
//                 {message && <p className="!text-green-400 !text-center !mb-4">{message}</p>}
//                 <div className="!space-y-6">
//                     <div>
//                         <label className="!text-white !block !font-medium">Full Name</label>
//                         <input
//                             className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
//                             name="name"
//                             value={currentUser}
//                             onChange={handleChange}
//                         />
//                     </div>
//                     <div>
//                         <label className="!text-white !block !font-medium">Email</label>
//                         <input
//                             className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
//                             name="email"
//                             value={currentEmail}
//                             onChange={handleChange}
//                         />
//                     </div>
//                     <div>
//                         <label className="!text-white !block !font-medium">Phone</label>
//                         <input
//                             className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
//                             name="phone"
//                             value={user.phone}
//                             onChange={handleChange}
//                         />
//                     </div>
//                     <div>
//                         <label className="!text-white !block !font-medium">Address</label>
//                         <input
//                             className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
//                             name="address"
//                             value={user.address}
//                             onChange={handleChange}
//                         />
//                     </div>
//                     <button
//                         onClick={handleSave}
//                         className="!w-full !bg-gradient-to-r !from-blue-500 !to-blue-700 !text-white !mt-6 !p-3 !rounded-lg !hover:from-blue-600 !hover:to-blue-800 !transition-all !duration-300 !shadow-md"
//                     >
//                         Save Changes
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };
//
// export default Settings;


import React, { useContext, useEffect, useState } from "react";
import { FinContext } from "../context/FinContext.jsx";
import axios from "axios";

const Settings = () => {
    const [user, setUser] = useState({
        name: "Abhishek Kadu",
        email: "abhishek@example.com",
        phone: "9876543210",
        address: "Pune, India",
    });

    const { token, getCurrentUser, currentUser, setCurrentUser, currentEmail, setCurrentEmail } = useContext(FinContext);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setCurrentUser(e.target.value);
    };

    // Updated handleSave as an async function
    const handleSave = async () => {
        try {
            const response = await axios.put(
                "http://localhost:5000/user/api/updateUser", // Ensure this is the correct URL
                { name: currentUser }, // Send the updated name
                { headers: { Authorization: `Bearer ${token}` } } // Include the token in headers
            );

            if (response.data.success) {
                setMessage("Settings saved successfully!");
                setTimeout(() => setMessage(""), 3000);
            } else {
                setMessage(response.data.message);
            }
        } catch (error) {
            console.error(error);
            setMessage("Error updating user details");
        }
    };

    useEffect(() => {
        getCurrentUser();
    }, [token]);

    return (
        <div className="!min-h-screen !bg-[#080f26] !flex !items-center !justify-center !p-6">
            <div className="!w-full !max-w-2xl !bg-[#101936] !border !border-[#343b4f] !shadow-2xl !p-10 !rounded-2xl">
                <h2 className="!text-3xl !font-extrabold !text-white !text-center !mb-8">Settings</h2>
                {message && <p className="!text-green-400 !text-center !mb-4">{message}</p>}
                <div className="!space-y-6">
                    <div>
                        <label className="!text-white !block !font-medium">Full Name</label>
                        <input
                            className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
                            name="name"
                            value={currentUser}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="!text-white !block !font-medium">Email</label>
                        <input
                            className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
                            name="email"
                            value={currentEmail}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="!text-white !block !font-medium">Phone</label>
                        <input
                            className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
                            name="phone"
                            value={user.phone}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="!text-white !block !font-medium">Address</label>
                        <input
                            className="!w-full !bg-[#1a233a] !border !border-[#343b4f] !text-white !mt-2 !p-3 !rounded-lg !focus:ring-2 !focus:ring-blue-500 !outline-none"
                            name="address"
                            value={user.address}
                            onChange={handleChange}
                        />
                    </div>
                    <button
                        onClick={handleSave}
                        className="!w-full !bg-gradient-to-r !from-blue-500 !to-blue-700 !text-white !mt-6 !p-3 !rounded-lg !hover:from-blue-600 !hover:to-blue-800 !transition-all !duration-300 !shadow-md"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
