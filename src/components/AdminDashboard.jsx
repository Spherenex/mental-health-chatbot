// import React, { useState, useEffect } from 'react';

// function AdminDashboard() {
//     const [patients, setPatients] = useState([]);
//     const [summaryStats, setSummaryStats] = useState({
//         totalPatients: 0,
//         totalSessions: 0,
//         criticalSessions: 0,
//     });

//     useEffect(() => {
//         const allUsers = JSON.parse(localStorage.getItem('users')) || {};
//         const patientList = Object.values(allUsers);
//         setPatients(patientList);

//         // Calculate summary statistics
//         let sessionCount = 0;
//         let criticalCount = 0;
//         patientList.forEach(patient => {
//             if (patient.chatHistory) {
//                 sessionCount += patient.chatHistory.length;
//                 patient.chatHistory.forEach(session => {
//                     if (session.finalEmotion === 'Critical') {
//                         criticalCount++;
//                     }
//                 });
//             }
//         });

//         setSummaryStats({
//             totalPatients: patientList.length,
//             totalSessions: sessionCount,
//             criticalSessions: criticalCount,
//         });
//     }, []);

//     return (
//         <div className="admin-dashboard">
//             <h1>Patient Monitoring Dashboard</h1>

//             {/* --- New Summary Section --- */}
//             <div className="dashboard-summary">
//                 <div className="summary-card">
//                     <h3>Total Patients</h3>
//                     <p>{summaryStats.totalPatients}</p>
//                 </div>
//                 <div className="summary-card">
//                     <h3>Total Sessions</h3>
//                     <p>{summaryStats.totalSessions}</p>
//                 </div>
//                 <div className="summary-card critical">
//                     <h3>Critical Sessions</h3>
//                     <p>{summaryStats.criticalSessions}</p>
//                 </div>
//             </div>

//             {/* --- New Card-Based Patient Grid --- */}
//             <div className="patient-grid">
//                 {patients.map(patient => (
//                     <div key={patient.email} className="patient-card">
//                         <div className="patient-card-header">
//                             <span className="patient-name">{patient.name}</span>
//                             <span className="patient-detail">Age: {patient.age}</span>
//                         </div>
//                         <div className="patient-card-body">
//                             <p className="patient-detail">{patient.email}</p>
//                             <p className="patient-detail">Phone: {patient.phone || 'Not Provided'}</p>
//                         </div>
//                         <div className="patient-card-footer">
//                             <h4>Session History</h4>
//                             {patient.chatHistory && patient.chatHistory.length > 0 ? (
//                                 <ul className="session-list">
//                                     {patient.chatHistory.slice(-5).reverse().map((session, index) => ( // Show last 5 sessions
//                                         <li key={index} className="session-item">
//                                             <span className="session-date">{new Date(session.date).toLocaleString()}</span>
//                                             <span className={`emotion-badge emotion-${(session.finalEmotion || 'Neutral').toLowerCase()}`}>
//                                                 {session.finalEmotion || 'Neutral'}
//                                             </span>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             ) : (
//                                 <p className="no-history">No chat history found.</p>
//                             )}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default AdminDashboard;





import React, { useState, useEffect } from 'react';

function AdminDashboard() {
    const [patients, setPatients] = useState([]);
    const [summaryStats, setSummaryStats] = useState({
        totalPatients: 0,
        totalSessions: 0,
        criticalSessions: 0,
    });

    useEffect(() => {
        const allUsers = JSON.parse(localStorage.getItem('users')) || {};
        const patientList = Object.values(allUsers);
        setPatients(patientList);

        let sessionCount = 0;
        let criticalCount = 0;
        patientList.forEach(patient => {
            if (patient.chatHistory) {
                sessionCount += patient.chatHistory.length;
                patient.chatHistory.forEach(session => {
                    if (session.finalEmotion === 'Critical') {
                        criticalCount++;
                    }
                });
            }
        });

        setSummaryStats({
            totalPatients: patientList.length,
            totalSessions: sessionCount,
            criticalSessions: criticalCount,
        });
    }, []);

    return (
        <div className="admin-dashboard">
            <h1>Patient Monitoring Dashboard</h1>

            <div className="dashboard-summary">
                <div className="summary-card">
                    <h3>Total Patients</h3>
                    <p>{summaryStats.totalPatients}</p>
                </div>
                <div className="summary-card">
                    <h3>Total Sessions</h3>
                    <p>{summaryStats.totalSessions}</p>
                </div>
                <div className="summary-card critical">
                    <h3>Critical Sessions</h3>
                    <p>{summaryStats.criticalSessions}</p>
                </div>
            </div>

            <div className="patient-grid">
                {patients.map(patient => (
                    <div key={patient.email} className="patient-card">
                        <div className="patient-card-header">
                            {/* --- AGE IS REMOVED FROM HERE --- */}
                            <span className="patient-name">{patient.name}</span>
                        </div>
                        <div className="patient-card-body">
                            {/* --- AGE IS ADDED HERE, ABOVE THE EMAIL --- */}
                            <p className="patient-detail">Age: {patient.age}</p>
                            <p className="patient-detail">{patient.email}</p>
                            <p className="patient-detail">Phone: {patient.phone || 'Not Provided'}</p>
                        </div>
                        <div className="patient-card-footer">
                            <h4>Session History</h4>
                            {patient.chatHistory && patient.chatHistory.length > 0 ? (
                                <ul className="session-list">
                                    {patient.chatHistory.slice(-5).reverse().map((session, index) => (
                                        <li key={index} className="session-item">
                                            <span className="session-date">{new Date(session.date).toLocaleString()}</span>
                                            <span className={`emotion-badge emotion-${(session.finalEmotion || 'Neutral').toLowerCase()}`}>
                                                {session.finalEmotion || 'Neutral'}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="no-history">No chat history found.</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminDashboard;
