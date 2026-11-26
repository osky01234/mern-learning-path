// Shows your components with different props. You don't need to edit this file.
import { Greeting, ProductCard, Card } from './PropsExercises.jsx';

export default function PropsPlayground() {
  return (
    <div>
      <Greeting name="Sam" />
      <Greeting name="Maria" />
      <Greeting />

      <ProductCard name="Mechanical Keyboard" price={89.5} onSale />
      <ProductCard name="USB-C Cable" price={9} onSale={false} />

      <Card title="Tips for learning React">
        <ul>
          <li>Build lots of small components</li>
          <li>Props go down, events go up</li>
        </ul>
      </Card>
    </div>
  );
}
