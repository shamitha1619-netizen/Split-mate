
const billInput = document.getElementById('bill');
const peopleOutput = document.getElementById('peopleCount');
const tipSelect = document.getElementById('tip');

const eachOutput = document.getElementById('each');
const originalOutput = document.getElementById('original');
const tipOutput = document.getElementById('tipAmount');
const grandOutput = document.getElementById('grand');

const message = document.getElementById('message');

let people = 4;

// Currency formatting
const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(value);

// Calculate bill split
function calculate() {

  const bill = Number(billInput.value);
  const tipRate = Number(tipSelect.value);

  // Validate bill amount
  if (!Number.isFinite(bill) ||
      bill < 0 ||
      billInput.value.trim() === '') {

    message.textContent =
      'Please enter a valid bill amount (zero or more).';

    eachOutput.textContent = '—';
    originalOutput.textContent = '—';
    tipOutput.textContent = '—';
    grandOutput.textContent = '—';

    return;
  }

  // Calculate tip and total
  const tipAmount = bill * tipRate / 100;
  const total = bill + tipAmount;

  // Calculate each person's share
  eachOutput.textContent = money(total / people);

  originalOutput.textContent = money(bill);
  tipOutput.textContent = money(tipAmount);
  grandOutput.textContent = money(total);

  message.textContent =
    `Split between ${people} ${
      people === 1 ? 'person' : 'people'
    }${tipRate ? ` with a ${tipRate}% tip` : ''}.`;

  document.getElementById('copyStatus').textContent = '';
}

// Decrease number of people
document.getElementById('minus').addEventListener('click', () => {

  if (people > 1) {
    people--;
  }

  peopleOutput.textContent = people;

  calculate();
});

// Increase number of people
document.getElementById('plus').addEventListener('click', () => {

  if (people < 100) {
    people++;
  }

  peopleOutput.textContent = people;

  calculate();
});

// Calculate button
document.getElementById('calculate').addEventListener('click', calculate);

// Automatically calculate when bill changes
billInput.addEventListener('input', calculate);

// Automatically calculate when tip changes
tipSelect.addEventListener('change', calculate);

// Copy bill summary
document.getElementById('copy').addEventListener('click', async () => {

  const bill = Number(billInput.value);

  if (!Number.isFinite(bill) ||
      bill < 0 ||
      billInput.value.trim() === '') {

    message.textContent =
      'Enter a valid bill amount before copying.';

    return;
  }

  const tipAmount = bill * Number(tipSelect.value) / 100;
  const total = bill + tipAmount;

  const summary = `SplitMate bill summary
Original bill: ${money(bill)}
Tip: ${money(tipAmount)}
Total: ${money(total)}
People: ${people}
Each person pays: ${money(total / people)}`;

  try {

    await navigator.clipboard.writeText(summary);

    document.getElementById('copyStatus').textContent =
      'Summary copied!';

  } catch {

    document.getElementById('copyStatus').textContent =
      'Copy is not available in this browser. You can note the amount above.';

  }

});

// Initial calculation
calculate();
