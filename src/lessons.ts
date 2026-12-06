export type LessonId = 's' | 'o' | 'l' | 'i' | 'd';

export interface Choice {
  title: string;
  description: string;
  code: string;
}

export interface Lesson {
  id: LessonId;
  title: string;
  short: string;
  recipe: string;
  minutes: number;
  color: string;
  summary: string;
  story: string;
  principle: string;
  before: string;
  problem: string;
  prediction: string;
  predictionOptions: string[];
  predictionAnswer: number;
  predictionExplanation: string;
  task: string;
  choices: Choice[];
  correctChoice: number;
  hint: string;
  takeaway: string;
  tradeoff: string;
  quiz: string;
  quizOptions: string[];
  quizAnswer: number;
  quizExplanation: string;
  transfer: string;
}

export const lessons: Lesson[] = [
  {
    id: 's',
    title: 'Single Responsibility',
    short: 'One job. Done well.',
    recipe: 'The overworked pizza chef',
    minutes: 8,
    color: 'sage',
    summary: 'Give each part of your code one clear reason to change.',
    story:
      'Meet Chef Everything. They price orders, format receipts, and coordinate deliveries. Now the receipt design has changed. Why are we touching the same class that calculates the bill?',
    principle:
      'A module should have one reason to change. Group things that change for the same reason; separate things that change for different reasons.',
    before: `class PizzaShop {
  checkout(prices: number[]) {
    const total = prices.reduce((sum, p) => sum + p, 0);
    const receipt = "Kitchen total: £" + total.toFixed(2);
    return { total, receipt };
  }
  arrangeDelivery(address: string) { /* courier rules */ }
}`,
    problem:
      'Pricing rules, receipt presentation, and courier rules belong to different areas of the business. Each can force this class to change.',
    prediction: 'The designer wants a new receipt layout. Which responsibility should change?',
    predictionOptions: ['The pricing calculation', 'Receipt formatting', 'Delivery coordination'],
    predictionAnswer: 1,
    predictionExplanation:
      'Receipt formatting changes because presentation requirements changed. Pricing and delivery should stay independent of that decision.',
    task: 'Choose a refactor that keeps pricing independent from receipt formatting.',
    choices: [
      {
        title: 'Rename the busy chef',
        description: 'Give PizzaShop a clearer name and keep every job inside it.',
        code: `class BetterPizzaShop {
  checkout(prices: number[], festive: boolean) {
    const total = prices.reduce((s, p) => s + p, 0);
    // Presentation choice accidentally changes the bill.
    return { total: festive ? total + 1 : total };
  }
}`,
      },
      {
        title: 'Give each responsibility its own home',
        description: 'Calculate the bill separately, then pass the result to a receipt formatter.',
        code: `function priceOrder(prices: number[]): number {
  return prices.reduce((sum, price) => sum + price, 0);
}

function formatReceipt(total: number, festive: boolean) {
  const prefix = festive ? "Happy holidays! " : "";
  return prefix + "Total: £" + total.toFixed(2);
}

const total = priceOrder([10, 8]);
const receipt = formatReceipt(total, true);`,
      },
      {
        title: 'Add a second checkout',
        description: 'Copy the calculation into a new checkout method for festive receipts.',
        code: `function normalCheckout(prices: number[]) {
  return prices.reduce((s, p) => s + p, 0);
}
function festiveCheckout(prices: number[]) {
  // This copy has already drifted: it misses the last pizza.
  return prices.slice(0, -1).reduce((s, p) => s + p, 0);
}`,
      },
    ],
    correctChoice: 1,
    hint: 'Could the receipt designer change their bit without touching the pricing calculation?',
    takeaway: 'Responsibility is about reasons to change, not the number of methods in a class.',
    tradeoff:
      'A tiny helper does not need five classes. Separate responsibilities when their changes start pulling in different directions.',
    quiz: 'A school app exports report cards and calculates grades. The PDF layout changes every term, while grading rules change independently. What would you do?',
    quizOptions: [
      'Put each method in a separate class automatically',
      'Keep everything together because it uses the same student data',
      'Separate grade calculation from report formatting',
    ],
    quizAnswer: 2,
    quizExplanation:
      'The two responsibilities change for different reasons. Separating them lets layout changes happen without risking the grading logic.',
    transfer:
      'Find a function in your own project that mixes a business decision with formatting or I/O. What causes each part to change?',
  },
  {
    id: 'o',
    title: 'Open/Closed',
    short: 'New toppings. Same base.',
    recipe: 'The ever-growing discount menu',
    minutes: 9,
    color: 'peach',
    summary: 'Add new behaviour through a stable extension point.',
    story:
      'Monday means a student discount. Tuesday brings a loyalty offer. Every new promotion adds another branch to checkout. The kitchen needs a way to welcome new offers without rewriting the till each time.',
    principle:
      'Software should be open for extension and closed for modification. A useful, stable abstraction lets you add behaviour without repeatedly changing the code that uses it.',
    before: `function checkout(total: number, offer: string) {
  if (offer === "student") return total * 0.9;
  if (offer === "loyalty") return total - 2;
  // Every new offer means editing checkout again.
  return total;
}`,
    problem:
      'Checkout knows every promotion. A new offer requires a change to established checkout logic and a fresh round of regression checks.',
    prediction: 'What happens when we add a weekend promotion to this version?',
    predictionOptions: [
      'We edit checkout to add another condition',
      'Checkout automatically discovers the offer',
      'TypeScript writes the missing implementation',
    ],
    predictionAnswer: 0,
    predictionExplanation:
      'The string-based decision tree must be edited for each new offer. A promotion interface would let checkout accept a new implementation instead.',
    task: 'Add a weekend offer: £3 off an order, with a minimum final price of £0. Keep checkout independent of offer names.',
    choices: [
      {
        title: 'Add one more if',
        description: 'Teach checkout about the weekend offer directly.',
        code: `function checkout(total: number, offer: string) {
  if (offer === "student") return total * 0.9;
  if (offer === "weekend") return Math.max(0, total - 3);
  return total;
}`,
      },
      {
        title: 'Change every order first',
        description: 'Apply a fixed £3 deduction before checkout, regardless of the chosen offer.',
        code: `function checkout(total: number) {
  return total - 3;
}
// No extension point, and small orders can go negative.`,
      },
      {
        title: 'Pass in a discount policy',
        description: 'Keep checkout stable and supply each offer as a function.',
        code: `type DiscountPolicy = (total: number) => number;

function checkout(total: number, discount: DiscountPolicy) {
  return discount(total);
}

const weekend: DiscountPolicy = total => Math.max(0, total - 3);
const student: DiscountPolicy = total => total * 0.9;

checkout(18, weekend); // 15
checkout(18, student); // 16.20`,
      },
    ],
    correctChoice: 2,
    hint: 'Checkout should know how to use an offer, without knowing which offers exist.',
    takeaway: 'Find the part that varies, give it a stable contract, and extend there.',
    tradeoff:
      'Closed does not mean never edit code. Correct bugs and improve designs. Add an extension point when you have a real variation to support, not an imagined future.',
    quiz: 'Your app exports CSV today and needs JSON tomorrow. Which design best supports further export formats?',
    quizOptions: [
      'Let exportReport accept an exporter with a stable export contract',
      'Put all future formats in one large switch statement',
      'Duplicate the entire report service for each format',
    ],
    quizAnswer: 0,
    quizExplanation:
      'A stable exporter contract lets report generation stay the same while a new exporter supplies the variation.',
    transfer:
      'Look for a conditional that keeps growing when a new type or provider appears. Is there a stable operation shared by those cases?',
  },
  {
    id: 'l',
    title: 'Liskov Substitution',
    short: 'Keep your promises.',
    recipe: 'The suspiciously generous discount',
    minutes: 10,
    color: 'lavender',
    summary: 'Make replacements honour the behaviour their callers expect.',
    story:
      'Every discount looks compatible to TypeScript: a number goes in, a number comes out. But the new £5-off policy returns −£3 on a £2 order. The till is now paying customers to take pizza home.',
    principle:
      'A subtype must be usable wherever its supertype is expected without breaking the expected behaviour. Honour the contract: do not strengthen preconditions or weaken postconditions.',
    before: `// Contract: for a finite total >= 0,
// return a finite final price between 0 and total.
type DiscountPolicy = (total: number) => number;

const fiveOff: DiscountPolicy = total => total - 5;

fiveOff(2); // -3. Type-correct, contract-broken.`,
    problem:
      'A matching signature is not enough. Checkout relies on behavioural promises that TypeScript alone cannot express here.',
    prediction: 'Why is fiveOff an unsafe replacement for a valid discount policy?',
    predictionOptions: [
      'It uses a function instead of a class',
      'It gives too small a discount',
      'It can return a negative final price',
    ],
    predictionAnswer: 2,
    predictionExplanation:
      'The caller accepts any non-negative total and expects a final price within the original range. Returning −3 breaks that postcondition.',
    task: 'Repair the £5-off policy so it honours the contract for every finite, non-negative total.',
    choices: [
      {
        title: 'Clamp the final price',
        description: 'Accept the same inputs and keep the result within the promised range.',
        code: `type DiscountPolicy = (total: number) => number;

const fiveOff: DiscountPolicy = total => Math.max(0, total - 5);

fiveOff(18); // 13
fiveOff(2);  // 0
fiveOff(0);  // 0`,
      },
      {
        title: 'Reject small orders',
        description: 'Throw an error if the order costs less than £5.',
        code: `const fiveOff: DiscountPolicy = total => {
  if (total < 5) throw new Error("Order too small");
  return total - 5;
};
// Stronger precondition: previously valid inputs now fail.`,
      },
      {
        title: 'Turn negatives positive',
        description: 'Use an absolute value to avoid a negative result.',
        code: `const fiveOff: DiscountPolicy = total => Math.abs(total - 5);

fiveOff(2); // 3. More than the original price!
fiveOff(0); // 5. A free order now costs money.`,
      },
    ],
    correctChoice: 0,
    hint: 'A fix must keep both promises: accept every valid input, and return a price between zero and that input.',
    takeaway: 'Substitution is about behaviour, not just inheritance or matching types.',
    tradeoff:
      'Write the important contract down. If two implementations cannot honestly share it, use different interfaces instead of hiding incompatibility behind exceptions.',
    quiz: 'A document reader promises that read() can be called twice. A replacement reader throws on the second call. Does it satisfy the contract?',
    quizOptions: [
      'Yes, because both have a read() method',
      'No, it breaks behaviour the caller was promised',
      'Yes, if the exception has a helpful message',
    ],
    quizAnswer: 1,
    quizExplanation:
      'The replacement weakens the promised behaviour. Callers that were valid with the original reader now fail.',
    transfer:
      'Pick two implementations of an interface. Could the same contract tests run against both, including edge cases and error behaviour?',
  },
  {
    id: 'i',
    title: 'Interface Segregation',
    short: 'Just the tools you need.',
    recipe: 'The printer that cannot fax',
    minutes: 8,
    color: 'butter',
    summary: 'Keep clients independent of capabilities they do not use.',
    story:
      'The kitchen buys a simple receipt printer. Unfortunately, our AllInOneDevice interface demands scanning and faxing too. Now a perfectly good printer has to pretend it can do jobs it was never built for.',
    principle:
      'Clients should not be forced to depend on methods they do not use. Prefer cohesive, client-focused interfaces over one interface that includes every possible capability.',
    before: `interface AllInOneDevice {
  print(text: string): string;
  scan(): string;
  fax(number: string): void;
}

class ReceiptPrinter implements AllInOneDevice {
  print(text: string) { return text; }
  scan(): string { throw new Error("Cannot scan"); }
  fax(): void { throw new Error("Cannot fax"); }
}`,
    problem:
      'Receipt printing depends on unrelated capabilities. Throwing or doing nothing just to satisfy an interface hides a design mismatch.',
    prediction: 'What does the receipt-printing client actually need?',
    predictionOptions: [
      'Only the print capability',
      'Print, scan, and fax because they share a device',
      'A new method called doEverything',
    ],
    predictionAnswer: 0,
    predictionExplanation:
      'The client only prints. It should depend on that focused capability, which both a simple printer and an all-in-one device can provide.',
    task: 'Let a basic receipt printer work with printReceipt without requiring scan or fax.',
    choices: [
      {
        title: 'Add empty methods',
        description: 'Make scan and fax silently do nothing.',
        code: `class ReceiptPrinter {
  print(text: string) { return text; }
  scan() { return ""; }
  fax(_number: string) { /* silently ignored */ }
}
// The client still depends on capabilities it never uses.`,
      },
      {
        title: 'Split by capability',
        description: 'Let printing depend on Printer; compose extra capabilities where needed.',
        code: `interface Printer {
  print(text: string): string;
}
interface Scanner { scan(): string; }
interface Fax { fax(number: string): void; }

function printReceipt(device: Printer, text: string) {
  return device.print(text);
}

const simplePrinter: Printer = { print: text => text };
printReceipt(simplePrinter, "Total: £18.00");`,
      },
      {
        title: 'Check every capability first',
        description: 'Require scanning before allowing a receipt to print.',
        code: `function printReceipt(device: AllInOneDevice, text: string) {
  device.scan(); // The receipt never needed scanning.
  return device.print(text);
}`,
      },
    ],
    correctChoice: 1,
    hint: 'Design the dependency around what the client consumes, not everything a device might do.',
    takeaway:
      'Small interfaces are useful when they represent cohesive needs, not merely because they are small.',
    tradeoff:
      'Do not split every method automatically. Keep operations together when clients use them together and they form one coherent capability.',
    quiz: 'A dashboard only reads records, but its repository interface also requires delete(). What should the dashboard depend on?',
    quizOptions: [
      'The full repository, with delete() throwing an error',
      'A repository with all methods made optional',
      'A read-only interface containing the operations the dashboard uses',
    ],
    quizAnswer: 2,
    quizExplanation:
      'A read-only interface expresses the dashboard’s actual needs. A full repository may still implement that interface alongside write capabilities.',
    transfer:
      'Look for stubbed methods or “not supported” exceptions. Is an interface asking an implementation for too much?',
  },
  {
    id: 'd',
    title: 'Dependency Inversion',
    short: 'Swap the tool. Keep the recipe.',
    recipe: 'A checkout with options',
    minutes: 10,
    color: 'sky',
    summary: 'Let business rules depend on contracts, not concrete services.',
    story:
      'Checkout creates its own card terminal. That makes it hard to test a payment failure or switch providers. We want the order process to describe what payment must do, and let an adapter handle the details.',
    principle:
      'High-level policies and low-level details should depend on abstractions. Abstractions should not depend on details; details should depend on abstractions.',
    before: `class CardTerminal {
  charge(amount: number): boolean { return amount <= 20; }
}

class Checkout {
  private payments = new CardTerminal();
  placeOrder(amount: number) {
    return this.payments.charge(amount)
      ? "confirmed" : "declined";
  }
}`,
    problem:
      'The high-level ordering rule constructs a specific payment implementation. Changing or testing the provider means reaching inside checkout.',
    prediction: 'What makes this checkout difficult to test with a declined payment?',
    predictionOptions: [
      'It returns a string',
      'It constructs its own concrete payment provider',
      'Its method takes an amount',
    ],
    predictionAnswer: 1,
    predictionExplanation:
      'The provider is fixed inside Checkout. Supplying a dependency makes it possible to use a controlled test implementation.',
    task: 'Let checkout use either a real provider or a fake, and only confirm an order when payment succeeds.',
    choices: [
      {
        title: 'Inject the concrete terminal',
        description: 'Pass a CardTerminal in, but keep checkout tied to that concrete class.',
        code: `class Checkout {
  constructor(private payments: CardTerminal) {}
  placeOrder(amount: number) {
    return this.payments.charge(amount)
      ? "confirmed" : "declined";
  }
}
// Injection alone does not invert the dependency on details.`,
      },
      {
        title: 'Always confirm',
        description: 'Avoid the dependency by assuming every payment succeeds.',
        code: `function placeOrder(_amount: number) {
  return "confirmed";
}
// A declined payment now becomes a confirmed order.`,
      },
      {
        title: 'Depend on a payment contract',
        description: 'Define the capability checkout needs and supply a matching implementation.',
        code: `interface PaymentPort {
  charge(amount: number): boolean;
}

class Checkout {
  constructor(private payments: PaymentPort) {}
  placeOrder(amount: number) {
    return this.payments.charge(amount)
      ? "confirmed" : "declined";
  }
}

const fake: PaymentPort = { charge: () => false };
new Checkout(fake).placeOrder(18); // "declined"`,
      },
    ],
    correctChoice: 2,
    hint: 'Inject the dependency, and type it against the capability the business rule owns—not a particular provider.',
    takeaway:
      'Dependency injection is a wiring technique. Dependency inversion is about which direction your code depends.',
    tradeoff:
      'Start with a small interface and ordinary constructors or functions. A dependency injection container is not required.',
    quiz: 'A reminder service directly imports an SMS vendor SDK. Which change best follows dependency inversion?',
    quizOptions: [
      'Define a Notifier contract for the reminder service and implement it with an SMS adapter',
      'Rename the SDK import to Notifier',
      'Create the vendor SDK inside a helper called abstraction()',
    ],
    quizAnswer: 0,
    quizExplanation:
      'The reminder policy depends on its own notification contract. The vendor-specific adapter implements that contract, keeping details outside the policy.',
    transfer:
      'Where does your business logic import a database, network client, or vendor SDK? Could a small contract describe just what that logic needs?',
  },
];

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}
