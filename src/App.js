// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;
// import React, { useState } from 'react';
// import { CheckCircle, AlertCircle, Upload, User, Calendar, Users, CreditCard, MapPin } from 'lucide-react';

// export default function App() {
//   // Sample extracted data (replace with real API data if available)
//   const [extractedData] = useState({
//     name: "Rajesh Kumar Singh",
//     dob: "15/08/1990",
//     gender: "Male",
//     aadhaarNo: "1234 5678 9012",
//     address: "House No. 123, Block A, Sector 15, Bhubaneswar, Odisha - 751001"
//   });

//   const [isConfirming, setIsConfirming] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);

//   const handleConfirm = () => {
//     setIsConfirming(true);
//     // Simulate API call
//     setTimeout(() => {
//       setIsConfirming(false);
//       setShowSuccess(true);
//     }, 1500);
//   };

//   const handleReupload = () => {
//     alert('Redirecting to upload page...');
//     // In real app, use navigation: e.g., react-router `navigate('/upload')`
//   };

//   if (showSuccess) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//         <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
//           <div className="mb-6">
//             <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
//           </div>
//           <h2 className="text-2xl font-bold text-gray-800 mb-3">KYC Verified Successfully!</h2>
//           <p className="text-gray-600 mb-6">
//             Your Aadhaar details have been verified and saved securely.
//           </p>
//           <button
//             onClick={() => setShowSuccess(false)}
//             className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
//           >
//             Done
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
//       <div className="max-w-3xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">Aadhaar KYC Verification</h1>
//           <p className="text-gray-600">Review and confirm your extracted details</p>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//           {/* Status Banner */}
//           <div className="bg-green-50 border-l-4 border-green-500 p-4 flex items-center">
//             <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
//             <p className="text-green-800 font-medium">Data extracted successfully</p>
//           </div>

//           {/* Extracted Details */}
//           <div className="p-8">
//             <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
//               <CreditCard className="w-6 h-6 mr-2 text-indigo-600" />
//               Extracted Aadhaar Details
//             </h2>

//             <div className="space-y-5">
//               {/* Name */}
//               <div className="flex items-start p-4 bg-gray-50 rounded-lg">
//                 <User className="w-5 h-5 text-indigo-600 mt-1 mr-3 flex-shrink-0" />
//                 <div className="flex-1">
//                   <p className="text-sm text-gray-600 font-medium mb-1">Full Name</p>
//                   <p className="text-lg text-gray-900 font-semibold">{extractedData.name}</p>
//                 </div>
//               </div>

//               {/* DOB and Gender */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="flex items-start p-4 bg-gray-50 rounded-lg">
//                   <Calendar className="w-5 h-5 text-indigo-600 mt-1 mr-3 flex-shrink-0" />
//                   <div className="flex-1">
//                     <p className="text-sm text-gray-600 font-medium mb-1">Date of Birth</p>
//                     <p className="text-lg text-gray-900 font-semibold">{extractedData.dob}</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start p-4 bg-gray-50 rounded-lg">
//                   <Users className="w-5 h-5 text-indigo-600 mt-1 mr-3 flex-shrink-0" />
//                   <div className="flex-1">
//                     <p className="text-sm text-gray-600 font-medium mb-1">Gender</p>
//                     <p className="text-lg text-gray-900 font-semibold">{extractedData.gender}</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Aadhaar Number */}
//               <div className="flex items-start p-4 bg-gray-50 rounded-lg">
//                 <CreditCard className="w-5 h-5 text-indigo-600 mt-1 mr-3 flex-shrink-0" />
//                 <div className="flex-1">
//                   <p className="text-sm text-gray-600 font-medium mb-1">Aadhaar Number</p>
//                   <p className="text-lg text-gray-900 font-semibold tracking-wider">{extractedData.aadhaarNo}</p>
//                 </div>
//               </div>

//               {/* Address */}
//               <div className="flex items-start p-4 bg-gray-50 rounded-lg">
//                 <MapPin className="w-5 h-5 text-indigo-600 mt-1 mr-3 flex-shrink-0" />
//                 <div className="flex-1">
//                   <p className="text-sm text-gray-600 font-medium mb-1">Address</p>
//                   <p className="text-base text-gray-900 leading-relaxed">{extractedData.address}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Info Notice */}
//             <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
//               <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
//               <p className="text-sm text-blue-800">
//                 Please verify all details carefully. If any information is incorrect, click "Re-upload Aadhaar" to try again.
//               </p>
//             </div>

//             {/* Action Buttons */}
//             <div className="mt-8 flex flex-col sm:flex-row gap-4">
//               <button
//                 onClick={handleReupload}
//                 className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center"
//               >
//                 <Upload className="w-5 h-5 mr-2" />
//                 Re-upload Aadhaar
//               </button>
              
//               <button
//                 onClick={handleConfirm}
//                 disabled={isConfirming}
//                 className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed flex items-center justify-center"
//               >
//                 {isConfirming ? (
//                   <>
//                     <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                     Confirming...
//                   </>
//                 ) : (
//                   <>
//                     <CheckCircle className="w-5 h-5 mr-2" />
//                     Confirm & Submit
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Footer Note */}
//         <p className="text-center text-sm text-gray-600 mt-6">
//           Your data is encrypted and stored securely as per government guidelines
//         </p>
//       </div>
//     </div>
//   );
// }
import React from 'react';
import AadhaarResultPage from './AadhaarResultPage';

function App() {
  return (
    <div>
      <AadhaarResultPage />
    </div>
  );
}

export default App;