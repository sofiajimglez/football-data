import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import competitionsService from '../../../services/competitions.service';
import { vi } from 'vitest';
import CompetitionMatches from './CompetitionMatches';

describe('Competition matches', () => {

  it("Renders the api error instead of Loading...", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(competitionsService, "detail").mockResolvedValue({ id: 2014 });
    vi.spyOn(competitionsService, "matches").mockRejectedValue({ response: { data: { message: "Request limit reached" } } });

    render(<BrowserRouter><CompetitionMatches /></BrowserRouter>);

    expect(await screen.findByText(/Request limit reached/)).toBeInTheDocument();
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });
});
