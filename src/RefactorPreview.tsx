import { useState } from 'react';
import { Check, ChefHat, Code2, CreditCard, Receipt, Truck, Workflow } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

const before = `class PizzaShop {
  checkout(order: Order) {
    // One class. Three reasons to change.
    const total = this.calculatePrice(order);
    this.printReceipt(total);
    this.arrangeDelivery(order.address);
  }
}`;
const after = `// Give every responsibility its own home.
const total = priceOrder(order);

const receipt = formatReceipt(total);

delivery.schedule(order.address);

// A new receipt layout? Pricing stays the same.`;

export function RefactorPreview() {
  const [refactored, setRefactored] = useState(false);
  return (
    <section className="refactor-preview" aria-label="Interactive refactoring preview">
      <div className="preview-toolbar">
        <span className="preview-file">
          <Code2 size={17} />
          kitchen.ts<span>TypeScript</span>
        </span>
        <div className="preview-switch" role="group" aria-label="Compare code versions">
          <button type="button" aria-pressed={!refactored} onClick={() => setRefactored(false)}>
            Before
          </button>
          <button type="button" aria-pressed={refactored} onClick={() => setRefactored(true)}>
            After
            <Check size={13} />
          </button>
        </div>
      </div>
      <div className="preview-content">
        <div className="preview-code">
          <CodeBlock
            label={refactored ? 'after.ts' : 'before.ts'}
            code={refactored ? after : before}
          />
        </div>
        <div className="preview-explanation">
          <span className="eyebrow">SINGLE RESPONSIBILITY IN ACTION</span>
          <h2>
            {refactored ? (
              <>
                A little separation. <br />A lot more clarity.
              </>
            ) : (
              <>
                One busy chef. <br />
                Too many jobs.
              </>
            )}
          </h2>
          <div className={`responsibility-map ${refactored ? 'separated' : ''}`}>
            <div className="map-owner">
              <ChefHat size={20} />
              <span>{refactored ? 'Clear responsibilities' : 'PizzaShop does it all'}</span>
              <Workflow size={17} />
            </div>
            <div className="map-jobs">
              <div>
                <CreditCard size={15} />
                <span>Price order</span>
                {refactored && <Check size={14} />}
              </div>
              <div>
                <Receipt size={15} />
                <span>Format receipt</span>
                {refactored && <Check size={14} />}
              </div>
              <div>
                <Truck size={15} />
                <span>Arrange delivery</span>
                {refactored && <Check size={14} />}
              </div>
            </div>
          </div>
          <p aria-live="polite">
            {refactored
              ? 'Change the receipt. Keep the pricing. That’s one less thing to worry about.'
              : 'A receipt redesign shouldn’t put your pricing logic at risk. Try the “After” version.'}
          </p>
        </div>
      </div>
      <div className="preview-footer">
        <span className="preview-indicator">
          <span />
          Interactive preview
        </span>
        <span>Same kitchen. Better code.</span>
      </div>
    </section>
  );
}
