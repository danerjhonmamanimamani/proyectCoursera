import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BookingForm, { getTodayDateString } from './BookingForm';
import Main, { initializeTimes, updateTimes } from './Main';

function getFutureDateString(daysAhead = 2) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

afterEach(() => {
  delete window.fetchAPI;
  delete window.submitAPI;
});

test('Renders the BookingForm static labels', () => {
  render(<BookingForm availableTimes={initializeTimes()} dispatch={jest.fn()} />);
  expect(screen.getByText('Choose date')).toBeInTheDocument();
  expect(screen.getByText('Choose time')).toBeInTheDocument();
  expect(screen.getByText('Number of guests')).toBeInTheDocument();
  expect(screen.getByText('Occasion')).toBeInTheDocument();
});

test('BookingForm applies HTML5 validation attributes to all input fields', () => {
  render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);

  const dateInput = screen.getByLabelText('Choose date');
  const timeSelect = screen.getByLabelText('Choose time');
  const guestsInput = screen.getByLabelText('Number of guests');
  const occasionSelect = screen.getByLabelText('Occasion');

  expect(dateInput).toHaveAttribute('type', 'date');
  expect(dateInput).toBeRequired();
  expect(dateInput).toHaveAttribute('min', getTodayDateString());

  expect(timeSelect).toBeRequired();

  expect(guestsInput).toHaveAttribute('type', 'number');
  expect(guestsInput).toBeRequired();
  expect(guestsInput).toHaveAttribute('min', '1');
  expect(guestsInput).toHaveAttribute('max', '10');

  expect(occasionSelect).toBeRequired();
});

test('BookingForm disables submit button when fields are invalid and shows error messages', () => {
  render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);

  const submitButton = screen.getByDisplayValue('Make Your reservation');
  expect(submitButton).toBeDisabled();

  const dateInput = screen.getByLabelText('Choose date');
  const guestsInput = screen.getByLabelText('Number of guests');

  // Past date should trigger error and keep submit disabled
  fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
  expect(screen.getByText(/cannot be in the past/i)).toBeInTheDocument();
  expect(submitButton).toBeDisabled();

  // Valid future date, invalid guests count (0 and 11)
  fireEvent.change(dateInput, { target: { value: getFutureDateString(2) } });
  expect(submitButton).toBeEnabled();

  fireEvent.change(guestsInput, { target: { value: '0' } });
  expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
  expect(submitButton).toBeDisabled();

  fireEvent.change(guestsInput, { target: { value: '11' } });
  expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
  expect(submitButton).toBeDisabled();

  // Valid guests count re-enables submit
  fireEvent.change(guestsInput, { target: { value: '4' } });
  expect(submitButton).toBeEnabled();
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

test('submitting BookingForm calls submitForm with valid form data', () => {
  const mockSubmitForm = jest.fn();
  const validDate = getFutureDateString(3);
  render(
    <BookingForm
      availableTimes={['17:00', '18:00']}
      dispatch={jest.fn()}
      submitForm={mockSubmitForm}
    />
  );

  fireEvent.change(screen.getByLabelText('Choose date'), {
    target: { value: validDate },
  });
  fireEvent.change(screen.getByLabelText('Choose time'), {
    target: { value: '18:00' },
  });
  fireEvent.change(screen.getByLabelText('Number of guests'), {
    target: { value: '4' },
  });
  fireEvent.change(screen.getByLabelText('Occasion'), {
    target: { value: 'Anniversary' },
  });
  fireEvent.click(screen.getByDisplayValue('Make Your reservation'));

  expect(mockSubmitForm).toHaveBeenCalledWith({
    date: validDate,
    time: '18:00',
    guests: 4,
    occasion: 'Anniversary',
  });
});

test('submitting reservation in Main navigates to ConfirmedBooking page', () => {
  window.fetchAPI = jest.fn(() => ['17:00', '19:00']);
  window.submitAPI = jest.fn(() => true);
  const validDate = getFutureDateString(4);

  render(
    <MemoryRouter initialEntries={['/booking']}>
      <Main />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText('Choose date'), {
    target: { value: validDate },
  });
  fireEvent.change(screen.getByLabelText('Number of guests'), {
    target: { value: '2' },
  });
  fireEvent.click(screen.getByDisplayValue('Make Your reservation'));

  expect(window.submitAPI).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('heading', { name: /Booking Confirmed!/i })).toBeInTheDocument();
  expect(screen.getByText(validDate)).toBeInTheDocument();
});
