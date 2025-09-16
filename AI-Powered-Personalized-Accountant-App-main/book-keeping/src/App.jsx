import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { Upload, AlertTriangle, CheckCircle, DollarSign, Target, TrendingUp } from 'lucide-react';

function App() {
  const [userData, setUserData] = useState(null);
  const [transactions, setTransactions] = useState(null);
  const [anomalies, setAnomalies] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    const mockData = {
      name: "John Doe",
      monthlyIncome: 50000,
      monthlySaving: 10000,
      goal: "Buy a House",
      timeframe: "5",
      risk: "Medium"
    };
    setUserData(mockData);

    const mockTransactions = {
      expenseByCategory: {
        "Groceries": 8000,
        "Rent": 15000,
        "Utilities": 5000,
        "Entertainment": 3000
      },
      totalExpense: 31000,
      totalIncome: 50000
    };
    setAnalysis(mockTransactions);
  };

  return (
      <div className="!min-h-screen !bg-[#080f26] !p-8">
        <h1 className="!text-3xl !text-white !font-bold !mb-8 !text-center">AI-Powered Financial Assistant</h1>

        {/* Sidebar */}
        <div className="!grid !grid-cols-1 md:!grid-cols-4 !gap-8">
          <div className="!bg-[#101936] !p-6 !rounded-lg !shadow-md">
            <h2 className="!text-xl !text-white !font-semibold !mb-4">User Profile</h2>
            <input
                type="text"
                placeholder="Enter Your Name"
                className="!w-full !p-2 !border !rounded !mb-4"
            />

            {userData && (
                <>
                  <div className="!mb-4">
                    <h3 className="!font-semibold text-white !mb-2">Financial Profile</h3>
                    <div className="!grid !grid-cols-2 !gap-2">
                      <div className="!bg-blue-50 !p-3 !rounded">
                        <p className="!text-sm !text-gray-600">Monthly Income</p>
                        <p className="!font-bold">₹{userData.monthlyIncome.toLocaleString()}</p>
                      </div>
                      <div className="!bg-green-50 !p-3 !rounded">
                        <p className="!text-sm !text-gray-600">Savings Target</p>
                        <p className="!font-bold">₹{userData.monthlySaving.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <div className={'text-white'}>
                    <h3 className="!font-semibold !mb-2">Financial Goals</h3>
                    <p className="!text-sm"><strong>Primary Goal:</strong> {userData.goal}</p>
                    <p className="!text-sm"><strong>Timeline:</strong> {userData.timeframe} years</p>
                    <p className="!text-sm"><strong>Risk Tolerance:</strong> {userData.risk}</p>
                  </div>
                </>
            )}
          </div>

          {/* Main Content */}
          <div className="md:!col-span-3">
            {/* File Upload */}
            <div className="!bg-white !p-6 !rounded-lg !shadow-md !mb-8">
              <div className="!flex !items-center !justify-center !w-full">
                <label className="!flex !flex-col !items-center !justify-center !w-full !h-32 !border-2 !border-dashed !rounded-lg !cursor-pointer !bg-gray-50 hover:!bg-gray-100">
                  <div className="!flex !flex-col !items-center !justify-center !pt-5 !pb-6">
                    <Upload className="!w-10 !h-10 !mb-3 !text-gray-400" />
                    <p className="!mb-2 !text-sm !text-gray-500">
                      <span className="!font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="!text-xs !text-gray-500">CSV or XLSX files only</p>
                  </div>
                  <input type="file" className="!hidden" onChange={handleFileUpload} accept=".csv,.xlsx" />
                </label>
              </div>
            </div>

            {analysis && (
                <>
                  {/* Charts */}
                  <div className="!grid !grid-cols-1 md:!grid-cols-2 !gap-8 !mb-8">
                    <div className=" !p-6 !rounded-lg !shadow-md !flex !justify-center">
                      <Plot
                          data={[{
                            values: Object.values(analysis.expenseByCategory),
                            labels: Object.keys(analysis.expenseByCategory),
                            type: 'pie',
                            hole: 0.3
                          }]}
                          layout={{
                            title: 'Expense Distribution',

                            height: 400,
                            width: '100%',
                            margin: { t: 30, b: 30, l: 30, r: 30 }
                          }}
                          config={{ responsive: true, useResizeHandler: true }}
                          style={{ width: '100%'}}
                      />
                    </div><br/>

                    <div className=" !p-6 !rounded-lg !shadow-md !flex !justify-center">
                      <Plot
                          data={[{
                            x: Object.keys(analysis.expenseByCategory),
                            y: Object.values(analysis.expenseByCategory),
                            type: 'bar'
                          }]}
                          layout={{
                            title: 'Expense Breakdown',
                            height: 400,
                            width: '100%',
                            margin: { t: 30, b: 30, l: 30, r: 30 }
                          }}
                          config={{ responsive: true, useResizeHandler: true }}
                          style={{ width: '100%', maxWidth: '450px' }}
                      />
                    </div>
                  </div>
                </>
            )}
          </div>
        </div>
      </div>
  );
}

export default App;