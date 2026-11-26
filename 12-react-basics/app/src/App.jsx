// A simple "exercise picker" so you can see each exercise in the browser.
// You don't need to change this file (but feel free to read it: it's all things you'll learn!).
import { useState } from 'react';
import ProfileCard from './exercises/01-jsx-and-components/ProfileCard.jsx';
import PropsPlayground from './exercises/02-props/PropsPlayground.jsx';
import { Counter, LightSwitch } from './exercises/03-state/StateExercises.jsx';
import { LikeButton, PasswordField, Spoiler } from './exercises/04-events-and-conditional/EventExercises.jsx';
import FilterableList from './exercises/05-lists-and-keys/FilterableList.jsx';
import SignupForm from './exercises/06-forms/SignupForm.jsx';
import ShoppingCart from './exercises/07-lifting-state/ShoppingCart.jsx';

const fruits = [
  { id: 1, name: 'Apple', category: 'fruit' },
  { id: 2, name: 'Banana', category: 'fruit' },
  { id: 3, name: 'Carrot', category: 'vegetable' },
  { id: 4, name: 'Blueberry', category: 'fruit' },
  { id: 5, name: 'Broccoli', category: 'vegetable' },
];

const products = [
  { id: 1, name: 'Apple', price: 0.5 },
  { id: 2, name: 'Bread', price: 3.25 },
  { id: 3, name: 'Milk', price: 2.99 },
];

const exercises = [
  { id: '01', title: 'JSX & components', render: () => <ProfileCard /> },
  { id: '02', title: 'Props', render: () => <PropsPlayground /> },
  {
    id: '03',
    title: 'State',
    render: () => (
      <>
        <Counter />
        <hr />
        <LightSwitch />
      </>
    ),
  },
  {
    id: '04',
    title: 'Events & conditionals',
    render: () => (
      <>
        <LikeButton initialLikes={41} />
        <hr />
        <PasswordField />
        <hr />
        <Spoiler text="Darth Vader is Luke's father." />
      </>
    ),
  },
  { id: '05', title: 'Lists & keys', render: () => <FilterableList items={fruits} /> },
  {
    id: '06',
    title: 'Forms',
    render: () => <SignupForm onSubmit={(data) => console.log('Submitted:', data)} />,
  },
  { id: '07', title: 'Lifting state', render: () => <ShoppingCart products={products} /> },
];

export default function App() {
  const [current, setCurrent] = useState(exercises[0].id);
  const exercise = exercises.find((e) => e.id === current);

  return (
    <div className="layout">
      <nav className="sidebar">
        <h1>⚛️ React Basics</h1>
        {exercises.map((e) => (
          <button
            key={e.id}
            className={e.id === current ? 'active' : ''}
            onClick={() => setCurrent(e.id)}
          >
            {e.id} · {e.title}
          </button>
        ))}
      </nav>
      <main className="stage">
        <h2 className="stage-title">
          {exercise.id} · {exercise.title}
        </h2>
        {exercise.render()}
      </main>
    </div>
  );
}
