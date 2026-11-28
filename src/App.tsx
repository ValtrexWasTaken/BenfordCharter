import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const ReturnBarChart = () => {
  return (
    <BarChart
      className='w-full max-w-200 h-full m-auto'
      responsive
      data={[{ digit: 'x', value: 12 }, { digit: 'y', value: 5 }]}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="digit" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="value" fill="#1580eb" radius={[10, 10, 0, 0]} />
    </BarChart>
  );
};

function App() {
  return (
    <div className='w-screen h-screen flex flex-col items-center bg-stone-200 py-5'>
      {/* heading */}
      <div className='max-w-275 2xl:w-5/8 xl:w-6/8 w-7/8 flex flex-col items-center rounded-md p-5 my-5 bg-stone-100'>
        <h1 className='text-6xl font-semibold tracking-wide text-center my-2 text-gray-800'>
          Benford's law
        </h1>
        <p className='text-lg sm:text-xl lg:text-2xl font-normal tracking-wide text-center my-2 text-gray-500'>
          Check whether your CSV obeys this law
        </p>
        <div className="w-full flex flex-col rounded-md p-10 mt-5 bg-stone-100">
          <div className="min-h-100 max-h-155 flex flex-col">
            <div className="w-full h-9/10">
              <ReturnBarChart />
            </div>
            <div className="w-full h-1/10 flex flex-row">
              <div className="w-1/2 h-full flex flex-col px-2">
                <p className="font-normal text-gray-500">Select a CSV file</p>
                <input className="h-8 w-full rounded-md border border-gray-500 bg-gray-50 text-sm shadow-sm
                                    file:border-0 file:bg-gray-200 file:hover:bg-gray-300 file:text-gray-900 file:text-sm file:font-medium file:h-full file:cursor-pointer file:px-2" type="file" accept=".csv" />
              </div>
              <div className="w-1/2 h-full flex flex-col px-2">
                <p className="font-normal text-gray-500">Select a column</p>
                <select className="h-8 w-full rounded-md border border-gray-500 bg-gray-50 text-sm shadow-sm disabled:opacity-90">
                  <option>Blob</option>
                  <option>Glong</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
