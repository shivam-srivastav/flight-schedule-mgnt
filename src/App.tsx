
import { useEffect } from 'react'
import './App.css';
import Table from "./components/Table";
import { useAppDispatch, useAppSelector } from './hooks/reduxHooks';
import { setFlightsData, setIsLoading, setResetFilteredFlightData } from './Reducers/flightReducer';
import type { DflightData } from './types';
import Loading from './components/Loading';
import  Filters  from './components/Filter';
import Search from './components/Search';
// Some exported filter component has an incorrect return type (void) in its file.
// Cast to any here to satisfy JSX typing without editing other files.


function App() {

  const flightDD = useAppSelector((state) => state.flight.flightsData);
  const loading = useAppSelector((state) => state.flight.isLoading);
  const dispatchData = useAppDispatch();

  const parseflightData = Object.values(flightDD) as DflightData[];


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('./data/flightData.json');
        const fetchedData: { flights: DflightData[] } = await response.json();
        setTimeout(() => {
          dispatchData(setFlightsData(fetchedData.flights));
          dispatchData(setIsLoading(false));

        }, 1000); // Simulate loading delay
      }
      catch (err) {
        console.log(err, "Error")
      }
    }
    fetchData()

  }, [])

  const handleReset = () => {
    dispatchData(setResetFilteredFlightData());
  };

  return (
    <>
      <h1>
        This is teleport Assignment
      </h1>
      {loading ? <Loading /> : <>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Search />
              <button onClick={() => handleReset()} style={{ marginLeft: '8px', padding: '8px 16px' }}>
                Reset data
              </button>
          </div>
          <Filters />

        </div>
        <Table data={parseflightData} />
      </>}

    </>
  )
}

export default App
