import './style.css'
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
} from 'chart.js'
import type { Categoria, Despesa } from './types.ts'

const categorias: Categoria[] = ['alimento', 'transporte', 'laser', 'saude', 'outros']

const categoryLabels: Record<Categoria, string> = {
  alimento: 'Alimento',
  transporte: 'Transporte',
  laser: 'Lazer',
  saude: 'Saúde',
  outros: 'Outros',
}

const categoryIcons: Record<Categoria, string> = {
  alimento: 'A',
  transporte: 'T',
  laser: 'L',
  saude: 'S',
  outros: 'O',
}

const despesas: Despesa[] = []

const form = document.querySelector<HTMLFormElement>('#expense-form')!
const titleInput = document.querySelector<HTMLInputElement>('#titulo')!
const valueInput = document.querySelector<HTMLInputElement>('#valor')!
const categoryInput = document.querySelector<HTMLSelectElement>('#categoria')!
const expenseList = document.querySelector<HTMLUListElement>('#expense-list')!
const emptyState = document.querySelector<HTMLDivElement>('#empty-state')!
const expenseTemplate = document.querySelector<HTMLTemplateElement>('#expense-template')!
const expenseCount = document.querySelector<HTMLSpanElement>('#expense-count')!
const totalGeneral = document.querySelector<HTMLParagraphElement>('#total-geral')!
const chartCanvas = document.querySelector<HTMLCanvasElement>(
  '#category-expense-chart',
)!
const chartEmptyState = document.querySelector<HTMLParagraphElement>(
  '#chart-empty-state',
)!

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip)

function formatCurrency(value: number): string {
  return currencyFormatter.format(value)
}

function formatCurrencyInput(value: string): string {
  const digits = value.replace(/\D/g, '')

  if (!digits) {
    return ''
  }

  const cents = Number(digits)
  if (!Number.isSafeInteger(cents)) {
    return value
  }

  return currencyFormatter
    .format(cents / 100)
    .replace(/^R\$\s*/, '')
}

function parseCurrencyInput(value: string): number {
  const digits = value.replace(/\D/g, '')
  return digits ? Number(digits) / 100 : 0
}

function createId(): string {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function setFieldError(
  input: HTMLInputElement | HTMLSelectElement,
  message: string,
): void {
  const error = document.querySelector<HTMLSpanElement>(`#${input.id}-error`)!
  error.textContent = message
  input.setAttribute('aria-invalid', message ? 'true' : 'false')
}

function clearFieldErrors(): void {
  setFieldError(titleInput, '')
  setFieldError(valueInput, '')
  setFieldError(categoryInput, '')
}

function validateForm(): boolean {
  clearFieldErrors()

  const title = titleInput.value.trim()
  const value = parseCurrencyInput(valueInput.value)
  const category = categoryInput.value

  let isValid = true

  if (!title) {
    setFieldError(titleInput, 'Informe um título para a despesa.')
    isValid = false
  }

  if (!valueInput.value || !Number.isFinite(value) || value <= 0) {
    setFieldError(valueInput, 'Informe um valor maior que zero.')
    isValid = false
  }

  if (!categorias.includes(category as Categoria)) {
    setFieldError(categoryInput, 'Selecione uma categoria.')
    isValid = false
  }

  return isValid
}

function calculateTotals(): Record<Categoria, number> & { geral: number } {
  const totals: Record<Categoria, number> & { geral: number } = {
    geral: 0,
    alimento: 0,
    transporte: 0,
    laser: 0,
    saude: 0,
    outros: 0,
  }

  for (const despesa of despesas) {
    totals.geral += despesa.valor
    totals[despesa.categoria] += despesa.valor
  }

  return totals
}

const categoryExpenseChart = new Chart<'bar', number[], string>(chartCanvas, {
  type: 'bar',
  data: {
    labels: categorias.map((category) => categoryLabels[category]),
    datasets: [
      {
        label: 'Total por categoria',
        data: categorias.map(() => 0),
        backgroundColor: '#36e68a',
        hoverBackgroundColor: '#58f7a3',
        borderRadius: 6,
        maxBarThickness: 48,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 250,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            ` Total: ${formatCurrency(context.parsed.y ?? 0)}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#aeb5c5',
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(157, 165, 183, 0.14)',
        },
        ticks: {
          color: '#9da5b7',
          callback: (value) => formatCurrency(Number(value)),
        },
      },
    },
  },
})

function renderExpenses(): void {
  expenseList.replaceChildren()

  for (const despesa of despesas) {
    const fragment = expenseTemplate.content.cloneNode(true) as DocumentFragment
    const item = fragment.querySelector<HTMLLIElement>('.expense-item')!
    const icon = fragment.querySelector<HTMLSpanElement>('.expense-item__icon')!
    const title = fragment.querySelector<HTMLParagraphElement>('.expense-item__title')!
    const category = fragment.querySelector<HTMLSpanElement>('.expense-item__category')!
    const value = fragment.querySelector<HTMLElement>('.expense-item__value')!

    item.dataset.category = despesa.categoria
    icon.textContent = categoryIcons[despesa.categoria]
    title.textContent = despesa.titulo
    category.textContent = categoryLabels[despesa.categoria]
    value.textContent = formatCurrency(despesa.valor)

    expenseList.append(fragment)
  }

  const count = despesas.length
  emptyState.hidden = count > 0
  expenseList.hidden = count === 0
  expenseCount.textContent = `${count} ${count === 1 ? 'registro' : 'registros'}`
}

function renderTotals(): void {
  const totals = calculateTotals()
  totalGeneral.textContent = formatCurrency(totals.geral)
  categoryExpenseChart.data.datasets[0].data = categorias.map(
    (category) => totals[category],
  )
  categoryExpenseChart.update()
  chartEmptyState.hidden = despesas.length > 0

  for (const category of categorias) {
    const element = document.querySelector<HTMLElement>(`#total-${category}`)
    if (element) {
      element.textContent = formatCurrency(totals[category])
    }
  }

  const highestCategory = categorias.reduce<Categoria | null>((highest, category) => {
    if (totals[category] <= 0) {
      return highest
    }

    if (!highest || totals[category] > totals[highest]) {
      return category
    }

    return highest
  }, null)

  for (const highlight of document.querySelectorAll<HTMLElement>(
    '[data-category-highlight]',
  )) {
    highlight.hidden = highlight.dataset.categoryHighlight !== highestCategory
  }
}

function render(): void {
  renderExpenses()
  renderTotals()
}

form.addEventListener('submit', (event) => {
  event.preventDefault()

  if (!validateForm()) {
    const firstInvalidField = form.querySelector<HTMLElement>(
      '[aria-invalid="true"]',
    )
    firstInvalidField?.focus()
    return
  }

  const novaDespesa: Despesa = {
    id: createId(),
    titulo: titleInput.value.trim(),
    valor: parseCurrencyInput(valueInput.value),
    categoria: categoryInput.value as Categoria,
  }

  despesas.push(novaDespesa)
  form.reset()
  clearFieldErrors()
  render()
  titleInput.focus()
})

titleInput.addEventListener('input', () => {
  if (titleInput.value.trim()) {
    setFieldError(titleInput, '')
  }
})

valueInput.addEventListener('input', () => {
  valueInput.value = formatCurrencyInput(valueInput.value)

  const value = parseCurrencyInput(valueInput.value)
  if (value > 0) {
    setFieldError(valueInput, '')
  }
})

categoryInput.addEventListener('change', () => {
  if (categorias.includes(categoryInput.value as Categoria)) {
    setFieldError(categoryInput, '')
  }
})

render()
