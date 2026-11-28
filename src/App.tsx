import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import Papa from 'papaparse';

type ChartBar = {
  digit: string,
  numberOfOccurences: number
}

type ChartBars = {
  bars: ChartBar[]
}

const BarChartElemet = ({ bars }: ChartBars) => {
  return (
    <BarChart
      className='w-full max-w-200 h-full m-auto'
      responsive
      data={bars}
    >
      <CartesianGrid />
      <XAxis dataKey="digit" />
      <YAxis dataKey="numberOfOccurences" width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="numberOfOccurences" name={"Number of occurences"} fill="#1580eb" radius={[10, 10, 0, 0]} />
    </BarChart>
  );
};

function App() {
  const digitsDefault: Array<ChartBar> = [
    { digit: "1", numberOfOccurences: 0 },
    { digit: "2", numberOfOccurences: 0 },
    { digit: "3", numberOfOccurences: 0 },
    { digit: "4", numberOfOccurences: 0 },
    { digit: "5", numberOfOccurences: 0 },
    { digit: "6", numberOfOccurences: 0 },
    { digit: "7", numberOfOccurences: 0 },
    { digit: "8", numberOfOccurences: 0 },
    { digit: "9", numberOfOccurences: 0 },
  ];

  const [csvFile, setCSVFile] = useState<File | null>(null);
  const [csvHeaders, setCSVHeaders] = useState<Array<string>>([]);
  const [csvData, setCSVData] = useState<Array<Array<string>>>([]);
  const [selectedHeader, setSelectedHeader] = useState<string>("");
  const [digitCount, setDigitCount] = useState<Array<ChartBar>>(digitsDefault);

  // Source - https://stackoverflow.com/a/77714637
  // Posted by Hamid Mohamadi
  // Retrieved 2026-11-28, License - CC BY-SA 4.
  const handleCSVFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files) {
      setCSVFile(files[0]);
    }
  }

  useEffect(() => {
    setCSVHeaders([]);
    setCSVData([]);
    setSelectedHeader("");
    setDigitCount(digitsDefault);

    const readFile = async () => {
      if (csvFile != null && csvFile != undefined) {
        const fileDataString = await csvFile.text();
        let parsedCSV = Papa.parse(fileDataString);
        if (parsedCSV.errors.length == 0) {
          setCSVHeaders(parsedCSV.data[0] as Array<string>);
          parsedCSV.data.splice(0, 1);
          setCSVData((parsedCSV.data as Array<Array<string>>))
        } else {
          alert("An error occured when parsing the csv file")
          console.log("An error occured when parsing the csv file")
        }
      }
    }
    readFile();
  }, [csvFile])

  useEffect(() => {
    const columnValues = csvData.map(row => row[Number(selectedHeader)]);
    if (columnValues.length == 0) return;
    let numbersFound = false;

    let currentDigits = digitsDefault;
    for (let i = 0; i < columnValues.length - 1; i++) {
      if (isNaN(Number(columnValues[i]))) {
        console.log("Non-number value encountered");
        continue;
      }

      const firstDigit = columnValues[i][0];
      const digitRecord = currentDigits.find((element) => element.digit == firstDigit);
      if (digitRecord != null && digitRecord != undefined) {
        digitRecord.numberOfOccurences++;
        numbersFound = true;
      }
    }
    if (!numbersFound) {
      alert("No number values located");
      console.log("No number values located");
    }

    setDigitCount(currentDigits);
  }, [selectedHeader])

  return (
    <div className='w-screen h-screen flex flex-col items-center bg-stone-200 py-5'>
      {/* heading */}
      <div className='max-w-275 2xl:w-5/8 xl:w-6/8 w-7/8 flex flex-col items-center rounded-md p-5 my-5 bg-stone-100'>
        <h1 className='text-6xl font-semibold tracking-wide text-center my-2 text-gray-800 hover:underline'>
          <a href='https://en.wikipedia.org/wiki/Benford%27s_law'>Benford's law</a>
        </h1>
        <p className='text-lg sm:text-xl lg:text-2xl font-normal tracking-wide text-center my-2 text-gray-500'>
          Check whether your CSV obeys this law
        </p>
        <div className="w-full flex flex-col rounded-md p-10 mt-5">
          <div className="min-h-100 max-h-155 flex flex-col">
            <div className="w-full h-9/10">
              <BarChartElemet bars={digitCount} />
            </div>
            <div className="w-full h-1/10 flex flex-row">
              <div className="w-1/2 h-full flex flex-col px-2">
                <p className="font-normal text-gray-500">Select a CSV file</p>
                <input className="h-8 w-full rounded-md border border-gray-500 bg-gray-50 text-sm shadow-sm
                  file:border-0 file:bg-gray-200 file:hover:bg-gray-300 file:text-gray-900 file:text-sm file:font-medium file:h-full file:cursor-pointer file:px-2"
                  name="csvFileInput" type="file" accept=".csv" onChange={handleCSVFileChange} />
              </div>
              <div className="w-1/2 h-full flex flex-col px-2">
                <p className="font-normal text-gray-500">Select a column</p>
                <select className="h-8 w-full rounded-md border border-gray-500 bg-gray-50 text-sm shadow-sm disabled:opacity-90"
                  name="csvColumnInput" value={selectedHeader} onChange={(e) => setSelectedHeader(e.target.value)}>
                  <option value="" disabled>Select the number column</option>
                  {
                    csvHeaders.map((s) => <option value={csvHeaders.indexOf(s)} key={csvHeaders.indexOf(s)}>{s}</option>)
                  }
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
