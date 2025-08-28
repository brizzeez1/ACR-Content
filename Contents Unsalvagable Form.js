import React, { useState } from 'react';

// SVG icons embedded directly into the component to avoid import issues
const ListIcon = ({ size = 24, className = 'text-indigo-600' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="8" x2="21" y1="6" y2="6"></line>
    <line x1="8" x2="21" y1="12" y2="12"></line>
    <line x1="8" x2="21" y1="18" y2="18"></line>
    <line x1="3" x2="3.01" y1="6" y2="6"></line>
    <line x1="3" x2="3.01" y1="12" y2="12"></line>
    <line x1="3" x2="3.01" y1="18" y2="18"></line>
  </svg>
);

const UserIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MapPinIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 21.35a2 2 0 0 1-2.03-2.73C10.74 15.65 12 13 12 13s1.26 2.65 2.03 5.62a2 2 0 0 1-2.03 2.73z"></path>
    <circle cx="12" cy="10" r="3"></circle>
    <path d="M12 21.35v-8.35a8.2 8.2 0 0 0 8-8V5c0-4.42-3.58-8-8-8s-8 3.58-8 8v.35c0 5.62 3.6 8.32 8 13z"></path>
  </svg>
);

const PlusCircleIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 8v8"></path>
    <path d="M8 12h8"></path>
  </svg>
);

const Trash2Icon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 6h18"></path>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <path d="M10 11v6"></path>
    <path d="M14 11v6"></path>
  </svg>
);

const SaveIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17 21 17 13 7 13 7 21"></polyline>
    <polyline points="7 3 7 8 15 8"></polyline>
  </svg>
);

const LoaderIcon = ({ size = 20, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
  </svg>
);


// The main App component that contains the entire form logic and UI
const App = () => {
  // State for the main job details
  const [jobName, setJobName] = useState('');
  const [jobAddress, setJobAddress] = useState('');
  
  // State for the dynamic line items, now with a 'qty' field
  const [lineItems, setLineItems] = useState([{ description: '', qty: '' }]);
  
  // State for loading and submission message
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  // Handle changes for the main job details
  const handleJobNameChange = (e) => setJobName(e.target.value);
  const handleJobAddressChange = (e) => setJobAddress(e.target.value);

  // Handle changes for a specific line item
  const handleLineItemChange = (index, event) => {
    const newItems = lineItems.map((item, i) => {
      if (i === index) {
        return { ...item, [event.target.name]: event.target.value };
      }
      return item;
    });
    setLineItems(newItems);
  };

  // Add a new empty line item to the list
  const handleAddLineItem = () => {
    setLineItems([...lineItems, { description: '', qty: '' }]);
  };

  // Remove a line item from the list by its index
  const handleRemoveLineItem = (index) => {
    const newItems = lineItems.filter((item, i) => i !== index);
    setLineItems(newItems);
  };

  // Handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    // Prepare the data to be sent, including the item number
    const formData = {
      jobName,
      jobAddress,
      // Map over the line items to add the 'itemNumber' property
      lineItems: lineItems.map((item, index) => ({
        itemNumber: index + 1,
        description: item.description,
        qty: item.qty
      }))
    };

    // Replace this URL with the Web app URL from your Google Apps Script deployment
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzMjhkQUV1SKjLovuKZI4Ou3I5nmZO2XqZLVvUe54fVxwLYinVbg6_Ui48YgnwHr5Re/exec';

    try {
      const response = await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors', // Important for cross-origin requests with Google Apps Script
        cache: 'no-cache',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // The 'no-cors' mode means we can't check the response directly,
      // but if the fetch completes, we assume success.
      setMessage('Form submitted successfully!');
      
      // Reset the form
      setJobName('');
      setJobAddress('');
      setLineItems([{ description: '', qty: '' }]);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setMessage('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const showMessage = (msg) => {
    const messageBox = document.createElement('div');
    messageBox.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50';
    messageBox.innerHTML = `
      <div class="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full text-center">
        <h3 class="text-lg font-bold text-gray-900 mb-2">Message</h3>
        <p class="text-sm text-gray-600 mb-4">${msg}</p>
        <button onclick="this.parentNode.parentNode.remove()" class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Close</button>
      </div>
    `;
    document.body.appendChild(messageBox);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl">
        <div className="p-6 sm:p-8">
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-indigo-100 rounded-full">
              <ListIcon size={24} className="text-indigo-600" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">Job Details</h1>
              <p className="text-gray-500 mt-1">Enter the job information and line items below.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Job Details Section */}
            <div className="space-y-4">
              <label htmlFor="jobName" className="block text-sm font-medium text-gray-700">Job Name</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  <UserIcon size={20} />
                </span>
                <input
                  type="text"
                  name="jobName"
                  id="jobName"
                  value={jobName}
                  onChange={handleJobNameChange}
                  className="flex-1 block w-full rounded-none rounded-r-md border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 transition-colors duration-200"
                  placeholder="e.g., ABC Co. Office Renovation"
                  required
                />
              </div>

              <label htmlFor="jobAddress" className="block text-sm font-medium text-gray-700 mt-4">Job Address</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  <MapPinIcon size={20} />
                </span>
                <input
                  type="text"
                  name="jobAddress"
                  id="jobAddress"
                  value={jobAddress}
                  onChange={handleJobAddressChange}
                  className="flex-1 block w-full rounded-none rounded-r-md border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 transition-colors duration-200"
                  placeholder="e.g., 123 Main St, Anytown"
                  required
                />
              </div>
            </div>

            {/* Line Items Section */}
            <div className="mt-8 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Line Items</h2>
              {lineItems.map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 bg-gray-50 p-4 rounded-lg shadow-inner border border-gray-200">
                  <div className="sm:w-1/6 flex items-center justify-center sm:block">
                    <span className="text-lg font-bold text-indigo-600">#{index + 1}</span>
                  </div>
                  <div className="w-full sm:w-2/3">
                    <label htmlFor={`description-${index}`} className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Description</label>
                    <input
                      type="text"
                      id={`description-${index}`}
                      name="description"
                      value={item.description}
                      onChange={(e) => handleLineItemChange(index, e)}
                      className="mt-1 block w-full rounded-md border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2"
                      placeholder="e.g., Labor, Materials, etc."
                      required
                    />
                  </div>
                  <div className="sm:w-1/3">
                    <label htmlFor={`qty-${index}`} className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</label>
                    <input
                      type="number"
                      step="1"
                      id={`qty-${index}`}
                      name="qty"
                      value={item.qty}
                      onChange={(e) => handleLineItemChange(index, e)}
                      className="mt-1 block w-full rounded-md border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm p-2"
                      placeholder="1"
                      required
                    />
                  </div>
                  {lineItems.length > 1 && (
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveLineItem(index)}
                        className="p-2 text-red-500 hover:text-red-700 transition-colors duration-200"
                        title="Remove Line Item"
                      >
                        <Trash2Icon size={24} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
              <div className="text-center sm:text-left">
                <button
                  type="button"
                  onClick={handleAddLineItem}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 mt-4"
                >
                  <PlusCircleIcon size={20} className="-ml-1 mr-2" />
                  Add Line Item
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-200 mt-8">
              <button
                type="submit"
                className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200 disabled:bg-gray-400"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <LoaderIcon size={20} className="mr-3 animate-spin" />
                ) : (
                  <SaveIcon size={20} className="-ml-1 mr-3" />
                )}
                {isSubmitting ? 'Submitting...' : 'Submit Job'}
              </button>
            </div>
          </form>
          {message && (
            <div className="mt-4 text-center">
              <p className={`text-sm font-medium ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
                {message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
