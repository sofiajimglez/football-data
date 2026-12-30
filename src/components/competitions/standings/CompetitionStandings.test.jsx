import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import competitionsService from '../../../services/competitions.service';
import { vi } from 'vitest';
import CompetitionStandings from './CompetitionStandings';

describe('Competition standings', () => {

  it("Renders the standings table and its legend", async () => {
    vi.spyOn(competitionsService, "detail").mockResolvedValue({
      id: 2014,
      name: "Campeonato 1",
      code: "PD",
      emblem: "path/emblem1.png",
      area: { name: "Country 1", flag: "path/flag1.png" },
      currentSeason: { startDate: "2022-08-14", endDate: "2023-06-04", currentMatchday: 38 }
    });
    vi.spyOn(competitionsService, "standings").mockResolvedValue({
      standings: [{
        table: [{
          position: 1,
          team: { name: "Team 1", shortName: "Team 1", crest: "path/crest/81.svg" },
          points: 88, won: 28, draw: 4, lost: 6, goalsFor: 70, goalsAgainst: 20
        }]
      }]
    });

    render(<BrowserRouter><CompetitionStandings /></BrowserRouter>);

    expect(await screen.findByText("Team 1")).toBeInTheDocument();
    expect(screen.getByText(/POS: Position/)).toBeInTheDocument();
  });

  it("Renders the api error instead of Loading...", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(competitionsService, "detail").mockResolvedValue({ id: 2014 });
    vi.spyOn(competitionsService, "standings").mockRejectedValue({ response: { data: { message: "Request limit reached" } } });

    render(<BrowserRouter><CompetitionStandings /></BrowserRouter>);

    expect(await screen.findByText(/Request limit reached/)).toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });
});
