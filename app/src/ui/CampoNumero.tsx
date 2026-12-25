type Props = { id?: string; valor: number; min: number; max: number; passo?: number; onChange: (v: number) => void }

/** Campo numérico que aplica cada valor válido enquanto se digita; ao sair, volta ao último valor válido. */
export const CampoNumero = ({ id, valor, min, max, passo, onChange }: Props) => (
  <input
    id={id}
    type="number"
    min={min}
    max={max}
    step={passo}
    inputMode={passo ? 'decimal' : 'numeric'}
    defaultValue={valor}
    onBlur={(ev) => (ev.target.value = String(valor))}
    onChange={(ev) => {
      const v = ev.target.valueAsNumber
      if (v >= min && v <= max) onChange(v)
    }}
  />
)
