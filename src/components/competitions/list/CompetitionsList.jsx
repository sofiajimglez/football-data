import { useEffect, useState } from "react";
import competitionsService from "../../../services/competitions.service";
import CompetitionItem from "./CompetitionItem";
import ErrorAlert from "../../errors/error-alert/ErrorAlert";
import SearchInput from "../../forms/search-input/SearchInput";
import Loading from "../../loading/Loading";
import './competitions.css';

export default function CompetitionsList() {

  // State variables for competitions list, fetch error message and search input
  const [competitions, setCompetitions] = useState([]);
  const [fetchError, setFetchError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {

    // Fetch competitions from the api and filters by type 'league'
    competitionsService.list()
      .then(res => {
        const competitionsList = res.competitions;
        const leagues = competitionsList.filter(competition => competition.type === 'LEAGUE');
        setCompetitions(leagues);
        setFetchError('');
      })
      .catch(error => {
        console.error(error);
        setFetchError(error.response?.data?.message || error.message || 'An error occurred. Please, try again later.');
      })
  }, []);

  // Handler for search input
  const onSearch = (value) => setSearch(value);

  // Filter competitions based on search input
  const filteredCompetitions = competitions.filter(elem => elem.name.toLowerCase().includes(search.toLowerCase()));

  // Render the error before the loading component, as there is no data when the api call fails
  if (fetchError) return (<ErrorAlert message={fetchError} />);

  // Render the loading component while data is being fetched from the api
  if (competitions.length === 0) return (<Loading />);

  return (
    <>
      <h2>Competitions List</h2>

      <SearchInput search={search} onSearch={onSearch} placeholder={"Search competition..."} />

      <section className="row gap-4 my-4 mx-2">
        {filteredCompetitions.map(elem => <CompetitionItem key={elem.id} competition={elem} />)}
      </section>

    </>
  )
};
