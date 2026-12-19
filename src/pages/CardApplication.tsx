import './CardApplication.css';
import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';

const formatAmount = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value);
const minimum = 15000;
const maximum = 600000;

const fields = [
  {
    name: 'lastName',
    label: 'Your last name',
    placeholder: 'For Example Doe',
    autoComplete: 'family-name',
  },
  {
    name: 'firstName',
    label: 'Your first name',
    placeholder: 'For Example Jhon',
    autoComplete: 'given-name',
  },
  {
    name: 'patronymic',
    label: 'Your patronymic',
    placeholder: 'For Example Victorovich',
    autoComplete: 'additional-name',
  },
  { name: 'term', label: 'Select term', placeholder: '' },
  {
    name: 'email',
    label: 'Your email',
    placeholder: 'test@gmail.com',
    autoComplete: 'email',
  },
  {
    name: 'birthDate',
    label: 'Your date of birth',
    placeholder: 'Select Date and Time',
    autoComplete: 'bday',
  },
  {
    name: 'series',
    label: 'Your passport series',
    placeholder: '0000',
    digits: 4,
  },
  {
    name: 'number',
    label: 'Your passport number',
    placeholder: '000000',
    digits: 6,
  },
];

export function CardApplication() {
  const [amount, setAmount] = useState(150000);
  const [validated, setValidated] = useState(false);
  const [dateActive, setDateActive] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidated(true);
  }

  return (
    <form
      className="application panel"
      id="application"
      aria-labelledby="application-title"
      onSubmit={handleSubmit}
      onChange={() => setValidated(false)}
    >
      <div className="application__settings">
        <div className="application__customize">
          <div className="application__heading">
            <h2 id="application-title">Customize your card</h2>
            <span>Step 1 of 5</span>
          </div>
          <div className="amount">
            <label htmlFor="amount">Select amount</label>
            <output className="amount__value" htmlFor="amount">
              {formatAmount(amount)}
            </output>
            <input
              id="amount"
              className="amount__slider"
              type="range"
              min={minimum}
              max={maximum}
              step="1000"
              value={amount}
              aria-valuetext={formatAmount(amount) + ' ₽'}
              style={
                {
                  '--progress':
                    ((amount - minimum) / (maximum - minimum)) * 100 + '%',
                } as CSSProperties
              }
              onChange={(event) => setAmount(event.target.valueAsNumber)}
            />
            <div className="amount__limits">
              <span>15 000</span>
              <span>600 000</span>
            </div>
          </div>
        </div>
        <div className="application__summary">
          <h3>You have chosen the amount</h3>
          <output htmlFor="amount">{formatAmount(amount)} ₽</output>
        </div>
      </div>
      <fieldset className="contact">
        <legend>Contact Information</legend>
        <div className="contact__grid">
          {fields.map(({ name, label, placeholder, autoComplete, digits }) => (
            <label className="contact__field" key={name}>
              <span>
                {label}
                {name !== 'patronymic' && (
                  <span className="contact__required" aria-hidden="true">
                    {' '}
                    *
                  </span>
                )}
              </span>
              {name === 'term' ? (
                <select name={name} required defaultValue="6">
                  {[6, 12, 18, 24].map((term) => (
                    <option key={term} value={term}>
                      {term} {term === 6 ? 'month' : 'months'}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={name}
                  type={
                    name === 'email'
                      ? 'email'
                      : name === 'birthDate' && dateActive
                        ? 'date'
                        : 'text'
                  }
                  required={name !== 'patronymic'}
                  placeholder={placeholder}
                  autoComplete={autoComplete ?? 'off'}
                  inputMode={digits ? 'numeric' : undefined}
                  pattern={digits ? '[0-9]{' + digits + '}' : undefined}
                  maxLength={digits}
                  onFocus={
                    name === 'birthDate' ? () => setDateActive(true) : undefined
                  }
                  onBlur={
                    name === 'birthDate'
                      ? (event) => setDateActive(Boolean(event.target.value))
                      : undefined
                  }
                />
              )}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="application__actions">
        {validated && (
          <span role="status">
            Details validated. No application has been sent.
          </span>
        )}
        <button className="button application__continue" type="submit">
          Continue
        </button>
      </div>
    </form>
  );
}
