import type { LessonId } from './lessons';

export interface CheckResult {
  name: string;
  passed: boolean;
  detail: string;
}
const money = (value: number) => `£${value.toFixed(2)}`;

// Deliberately bounded simulations of the displayed examples. No learner text is executed.
export function runRecipeChecks(id: LessonId, choice: number): CheckResult[] {
  switch (id) {
    case 's': {
      const prices = [10, 8];
      const total = prices.reduce((sum, p) => sum + p, 0);
      const festiveTotal =
        choice === 0
          ? total + 1
          : choice === 2
            ? prices.slice(0, -1).reduce((s, p) => s + p, 0)
            : total;
      return [
        {
          name: 'Two pizzas cost £18',
          passed: total === 18,
          detail: `Normal bill: ${money(total)}.`,
        },
        {
          name: 'A receipt redesign does not change pricing',
          passed: festiveTotal === total,
          detail: `Festive bill: ${money(festiveTotal)}. Expected ${money(total)}.`,
        },
        {
          name: 'Responsibilities change independently',
          passed: choice === 1,
          detail:
            choice === 1
              ? 'Pricing and formatting have separate functions.'
              : 'Design review: renaming or copying has not separated the reasons to change.',
        },
      ];
    }
    case 'o': {
      const weekend = (total: number) => (choice === 1 ? total - 3 : Math.max(0, total - 3));
      return [
        {
          name: 'Weekend offer: £18 becomes £15',
          passed: weekend(18) === 15,
          detail: `Result: ${money(weekend(18))}.`,
        },
        {
          name: 'Small orders cannot go below £0',
          passed: weekend(2) >= 0,
          detail: `£2 order becomes ${money(weekend(2))}.`,
        },
        {
          name: 'Add a policy without editing checkout',
          passed: choice === 2,
          detail:
            choice === 2
              ? 'Design review: checkout accepts any DiscountPolicy.'
              : 'Design review: checkout still knows the offer or hard-codes its calculation.',
        },
      ];
    }
    case 'l': {
      const fiveOff = (total: number) => {
        if (choice === 1 && total < 5) throw new Error('Order too small');
        return choice === 0
          ? Math.max(0, total - 5)
          : choice === 2
            ? Math.abs(total - 5)
            : total - 5;
      };
      return [18, 5, 2, 0].map((total) => {
        try {
          const result = fiveOff(total);
          return {
            name: `Honour the contract for a ${money(total)} order`,
            passed: Number.isFinite(result) && result >= 0 && result <= total,
            detail: `Final price: ${money(result)}. Allowed range: £0.00–${money(total)}.`,
          };
        } catch {
          return {
            name: `Honour the contract for a ${money(total)} order`,
            passed: false,
            detail: 'The policy threw for an input the original contract accepts.',
          };
        }
      });
    }
    case 'i': {
      const simplePrinter = { print: (text: string) => text };
      const text = 'Total: £18.00';
      const output = choice === 2 ? null : simplePrinter.print(text);
      return [
        {
          name: 'A simple printer can print a receipt',
          passed: output === text,
          detail: output ?? 'Attempted an unsupported scan before printing.',
        },
        {
          name: 'The client depends only on printing',
          passed: choice === 1,
          detail:
            choice === 1
              ? 'Design review: parameter type is Printer.'
              : 'Design review: unrelated methods are still part of the dependency.',
        },
        {
          name: 'No fake or unsupported capabilities',
          passed: choice === 1,
          detail:
            choice === 1
              ? 'The simple printer honestly fulfils its whole interface.'
              : 'Empty methods or unsupported calls conceal the mismatch.',
        },
      ];
    }
    case 'd': {
      const placeOrder = (charge: () => boolean) =>
        choice === 1 || charge() ? 'confirmed' : 'declined';
      return [
        {
          name: 'Successful payment confirms the order',
          passed: placeOrder(() => true) === 'confirmed',
          detail: `Order: ${placeOrder(() => true)}.`,
        },
        {
          name: 'Declined payment does not confirm the order',
          passed: placeOrder(() => false) === 'declined',
          detail: `Order: ${placeOrder(() => false)}.`,
        },
        {
          name: 'The policy depends on a payment abstraction',
          passed: choice === 2,
          detail:
            choice === 2
              ? 'Design review: Checkout depends on PaymentPort.'
              : 'Design review: the concrete dependency remains, or payment was skipped.',
        },
      ];
    }
  }
}

export const allPassed = (checks: CheckResult[]) =>
  checks.length > 0 && checks.every((check) => check.passed);
