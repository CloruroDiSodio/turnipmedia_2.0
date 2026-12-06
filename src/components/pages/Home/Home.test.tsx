import { fireEvent, render, screen } from '@testing-library/react';
import Home from './Home';

test('renders the home greeting', () => {
  render(<Home />);
  expect(screen.getByText('Hi! :)')).toBeTruthy();
});

test('the tea break button swaps the portrait', () => {
  render(<Home />);
  const button = screen.getByRole('button', { name: 'Tea break' });
  expect(screen.getByRole('img', { name: /smiling/ })).toBeTruthy();

  fireEvent.click(button);
  expect(button.getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('img', { name: /cup of tea/ })).toBeTruthy();
  expect(screen.getByText('A cup of tea.')).toBeTruthy();
});

test('names Denise Moscon in the text and in the structured data', () => {
  const { container } = render(<Home />);
  expect(screen.getByText("I'm Denise Moscon, nice to meet you!")).toBeTruthy();

  const script = container.querySelector('script[type="application/ld+json"]');
  const graph = JSON.parse(script?.textContent ?? '{}')['@graph'];
  const person = graph.find((node: { '@type': string }) => node['@type'] === 'Person');
  expect(person.name).toBe('Denise Moscon');
  expect(person.sameAs).toContain('https://www.linkedin.com/in/denisemoscon/');
  // The profile page and the site point at the same person.
  const profile = graph.find((node: { '@type': string }) => node['@type'] === 'ProfilePage');
  expect(profile.mainEntity['@id']).toBe(person['@id']);
});
