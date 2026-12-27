import { render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';
import { initializeTimes, updateTimes } from './Main';

afterEach(() => {
  delete window.fetchAPI;
});

test('Renders the BookingForm static labels', () => {
  render(<BookingForm availableTimes={initializeTimes()} dispatch={jest.fn()} />);
  expect(screen.getByText('Choose date')).toBeInTheDocument();
  expect(screen.getByText('Choose time')).toBeInTheDocument();
  expect(screen.getByText('Number of guests')).toBeInTheDocument();
  expect(screen.getByText('Occasion')).toBeInTheDocument();
});

test('initializeTimes returns a non-empty array of available times from fetchAPI', () => {
  const mockTimes = ['17:00', '18:30', '20:00'];
  window.fetchAPI = jest.fn(() => mockTimes);

  const result = initializeTimes();
  expect(window.fetchAPI).toHaveBeenCalledTimes(1);
  expect(result).toEqual(mockTimes);
  expect(result.length).toBeGreaterThan(0);
});

test('updateTimes returns updated available times from fetchAPI for the selected date', () => {
  const initialState = ['17:00', '18:00'];
  const updatedTimes = ['17:30', '19:00', '21:30'];
  window.fetchAPI = jest.fn(() => updatedTimes);

  const action = { type: 'UPDATE_TIMES', date: '2026-12-27' };
  const result = updateTimes(initialState, action);

  expect(window.fetchAPI).toHaveBeenCalledTimes(1);
  const calledDate = window.fetchAPI.mock.calls[0][0];
  expect(calledDate).toBeInstanceOf(Date);
  expect(calledDate.getDate()).toBe(27);
  expect(result).toEqual(updatedTimes);
});

test('fallback fetchAPI returns different available times for different dates', () => {
  const day1 = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-12-01' });
  const day2 = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-12-02' });

  expect(Array.isArray(day1)).toBe(true);
  expect(Array.isArray(day2)).toBe(true);
  expect(day1.length).toBeGreaterThan(0);
  expect(day2.length).toBeGreaterThan(0);
  expect(day1).not.toEqual(day2);
});
