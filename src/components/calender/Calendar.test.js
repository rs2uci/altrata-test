import React from 'react';
import { render, screen } from '@testing-library/react';
import Calendar from './calender/Calendar';
import '@testing-library/jest-dom';

test('March 2020 – header, day headers, 23 highlighted', () => {
  render(<Calendar date={new Date(2020, 2, 23)} />);

  expect(screen.getByText('March 2020')).toBeInTheDocument();
  expect(screen.getByText('Su')).toBeInTheDocument();
  expect(screen.getByText('Sa')).toBeInTheDocument();

  const selected = screen.getByText('23');
  expect(selected).toHaveClass('selected');

  expect(screen.getByText('1')).not.toHaveClass('selected');
});

test('October 2022 – correct header and day 3 highlighted', () => {
  render(<Calendar date={new Date(2022, 9, 3)} />);

  expect(screen.getByText('October 2022')).toBeInTheDocument();

  const day3 = screen.getByText('3');
  expect(day3).toHaveClass('selected');
});