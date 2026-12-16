"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../content/services";

const projectTypes = services.map(({ title }) => title);
const budgets = [
  "До 100 000 €",
  "100 000 – 500 000 €",
  "500 000 – 1 000 000 €",
  "Более 1 000 000 €",
  "Обсудим позже",
];
const minMessageLength = 10;
const demoDelayMs = 900;

const statusText = {
  idle: "",
  invalid: "Проверьте выделенные поля.",
  checking: "Проверяем заявку…",
  offline:
    "Нет подключения к интернету. Проверьте соединение и попробуйте ещё раз.",
  success: "Заявка заполнена верно. Отправка в деморежиме отключена.",
};

const fieldHints: Record<string, string> = {
  name: "Укажите имя.",
  email: "Укажите адрес электронной почты, например name@example.com.",
  project: "Выберите тип проекта.",
  budget: "Выберите бюджет или вариант «Обсудим позже».",
  message: `Введите не менее ${minMessageLength} символов.`,
};

function isField(target: EventTarget) {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
  );
}

type SelectFieldProps = {
  name: "project" | "budget";
  label: string;
  options: string[];
};

function SelectField({ name, label, options }: SelectFieldProps) {
  return (
    <label>
      {label}
      <select required name={name} defaultValue="">
        <option disabled value="">
          Выберите вариант
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export function Contact() {
  const [status, setStatus] = useState<keyof typeof statusText>("idle");

  function handleChange({ target }: FormEvent<HTMLFormElement>) {
    if (!isField(target)) return;
    const tooShort =
      target.name === "message" &&
      target.value.trim().length < minMessageLength;
    target.setCustomValidity(tooShort ? fieldHints.message : "");
    setStatus("idle");
  }

  function handleInvalid({ target }: FormEvent<HTMLFormElement>) {
    if (!isField(target)) return;
    target.setCustomValidity(fieldHints[target.name]);
    setStatus("invalid");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setStatus("checking");
    await new Promise((resolve) => setTimeout(resolve, demoDelayMs));
    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }

    form.reset();
    setStatus("success");
  }

  return (
    <section id="contact" className="section-pad theme-dark">
      <div className="section-label">Контакты</div>
      <h2 lang="en" data-reveal>
        Let’s create something <em>timeless.</em>
      </h2>
      <form
        className="contact-form"
        onChange={handleChange}
        onInvalid={handleInvalid}
        onSubmit={handleSubmit}
      >
        <fieldset disabled={status === "checking"}>
          <label>
            Имя
            <input name="name" autoComplete="name" required pattern=".*\S.*" />
          </label>
          <label>
            Электронная почта
            <input name="email" autoComplete="email" type="email" required />
          </label>

          <SelectField
            name="project"
            label="Тип проекта"
            options={projectTypes}
          />
          <SelectField name="budget" label="Бюджет" options={budgets} />
          <label className="col-span-full">
            Сообщение
            <textarea
              name="message"
              required
              minLength={minMessageLength}
              placeholder={`Расскажите о проекте (минимум ${minMessageLength} символов)`}
            />
          </label>
          <button className="outline-button">
            Проверить заявку <ArrowUpRight />
          </button>
        </fieldset>
        <p>Деморежим. Форма не отправляет и не сохраняет данные.</p>
        <div role="status">{statusText[status]}</div>
      </form>
    </section>
  );
}
