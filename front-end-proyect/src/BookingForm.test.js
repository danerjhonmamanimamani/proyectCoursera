import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BookingForm, { getTodayDateString, validateBookingForm } from './BookingForm';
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

describe('Paso 1: HTML5 validation attributes per form field', () => {
  test('date input has type="date", required, and min set to today', () => {
    render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);
    const dateInput = screen.getByLabelText('Choose date');

    expect(dateInput).toHaveAttribute('type', 'date');
    expect(dateInput).toBeRequired();
    expect(dateInput).toHaveAttribute('min', getTodayDateString());
  });

  test('time select has required attribute', () => {
    render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);
    const timeSelect = screen.getByLabelText('Choose time');

    expect(timeSelect).toBeRequired();
  });

  test('guests input has type="number", required, min="1", and max="10"', () => {
    render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);
    const guestsInput = screen.getByLabelText('Number of guests');

    expect(guestsInput).toHaveAttribute('type', 'number');
    expect(guestsInput).toBeRequired();
    expect(guestsInput).toHaveAttribute('min', '1');
    expect(guestsInput).toHaveAttribute('max', '10');
  });

  test('occasion select has required attribute', () => {
    render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);
    const occasionSelect = screen.getByLabelText('Occasion');

    expect(occasionSelect).toBeRequired();
  });

  test('submit button includes aria-label="On Click" and all labels map to inputs via htmlFor', () => {
    render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);
    const submitButton = screen.getByDisplayValue('Make Your reservation');

    expect(submitButton).toHaveAttribute('aria-label', 'On Click');
    expect(screen.getByLabelText('Choose date')).toHaveAttribute('id', 'res-date');
    expect(screen.getByLabelText('Choose time')).toHaveAttribute('id', 'res-time');
    expect(screen.getByLabelText('Number of guests')).toHaveAttribute('id', 'guests');
    expect(screen.getByLabelText('Occasion')).toHaveAttribute('id', 'occasion');
  });
});

describe('Paso 2: JavaScript validation function (valid & invalid states)', () => {
  test('validateBookingForm returns no errors for valid reservation data', () => {
    const errors = validateBookingForm(
      {
        date: '2026-12-28',
        time: '19:00',
        guests: 4,
        occasion: 'Anniversary',
      },
      '2026-12-26'
    );
    expect(errors).toEqual({});
  });

  test('validateBookingForm returns errors for invalid date, time, guests, and occasion', () => {
    const emptyErrors = validateBookingForm(
      {
        date: '',
        time: '',
        guests: 0,
        occasion: '',
      },
      '2026-12-26'
    );
    expect(emptyErrors.date).toMatch(/choose a reservation date/i);
    expect(emptyErrors.time).toMatch(/choose a reservation time/i);
    expect(emptyErrors.guests).toMatch(/between 1 and 10/i);
    expect(emptyErrors.occasion).toMatch(/select an occasion/i);

    const pastAndOverLimitErrors = validateBookingForm(
      {
        date: '2026-12-20',
        time: '18:00',
        guests: 12,
        occasion: 'Birthday',
      },
      '2026-12-26'
    );
    expect(pastAndOverLimitErrors.date).toMatch(/cannot be in the past/i);
    expect(pastAndOverLimitErrors.guests).toMatch(/between 1 and 10/i);
    expect(pastAndOverLimitErrors.time).toBeUndefined();
    expect(pastAndOverLimitErrors.occasion).toBeUndefined();
  });

  test('BookingForm disables submit for invalid input and enables it when all fields are valid', () => {
    render(<BookingForm availableTimes={['17:00', '18:00']} dispatch={jest.fn()} />);

    const submitButton = screen.getByDisplayValue('Make Your reservation');
    const dateInput = screen.getByLabelText('Choose date');
    const guestsInput = screen.getByLabelText('Number of guests');

    expect(submitButton).toBeDisabled();

    fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
    expect(screen.getByText(/cannot be in the past/i)).toBeInTheDocument();
    expect(submitButton).toBeDisabled();

    fireEvent.change(dateInput, { target: { value: getFutureDateString(2) } });
    expect(submitButton).toBeEnabled();

    fireEvent.change(guestsInput, { target: { value: '0' } });
    expect(screen.getByText(/between 1 and 10/i)).toBeInTheDocument();
    expect(submitButton).toBeDisabled();

    fireEvent.change(guestsInput, { target: { value: '11' } });
    expect(submitButton).toBeDisabled();

    fireEvent.change(guestsInput, { target: { value: '4' } });
    expect(submitButton).toBeEnabled();
  });
});

describe('Reducer and booking submission integration', () => {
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

  test('displays meaningful error message when no time slots are available', () => {
    render(<BookingForm availableTimes={[]} dispatch={jest.fn()} />);

    expect(
      screen.getByText(/no time slots are available for the selected date/i)
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue('Make Your reservation')).toBeDisabled();
  });

  test('displays meaningful error message if submitAPI returns false', () => {
    window.fetchAPI = jest.fn(() => ['17:00', '19:00']);
    window.submitAPI = jest.fn(() => false);
    const validDate = getFutureDateString(5);

    render(
      <MemoryRouter initialEntries={['/booking']}>
        <Main />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText('Choose date'), {
      target: { value: validDate },
    });
    fireEvent.click(screen.getByDisplayValue('Make Your reservation'));

    expect(window.submitAPI).toHaveBeenCalledTimes(1);
    expect(
      screen.getByText(/could not complete your reservation right now/i)
    ).toBeInTheDocument();
  });
});
